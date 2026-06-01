import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI as string;

if (!MONGODB_URI) {
  throw new Error(
    "MONGODB_URI environment variable is not defined. Add it to your .env.local file."
  );
}

// ─── Cached connection (Next.js hot reload safe) ──────────────────────────────

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

// Attach cache to global object to survive Next.js hot reloads in dev
declare global {
  // eslint-disable-next-line no-var
  var mongooseCache: MongooseCache;
}

const cached: MongooseCache = global.mongooseCache ?? { conn: null, promise: null };
global.mongooseCache = cached;

// ─── connectDB ────────────────────────────────────────────────────────────────

export async function connectDB(): Promise<typeof mongoose> {
  // Already connected — return cached connection
  if (cached.conn) return cached.conn;

  // Connection in progress — wait for it
  if (!cached.promise) {
    cached.promise = mongoose
      .connect(MONGODB_URI, {
        dbName:         "vairaa-coders",   // explicit db name
        bufferCommands: false,             // fail fast instead of queuing
      })
      .then((m) => {
        console.log("✅ MongoDB connected:", m.connection.host);
        return m;
      })
      .catch((err) => {
        cached.promise = null;             // reset so next call retries
        console.error("❌ MongoDB connection error:", err);
        throw err;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

// ─── Connection status helper ─────────────────────────────────────────────────

export function getConnectionState(): string {
  const states: Record<number, string> = {
    0: "disconnected",
    1: "connected",
    2: "connecting",
    3: "disconnecting",
  };
  return states[mongoose.connection.readyState] ?? "unknown";
}

export default connectDB;