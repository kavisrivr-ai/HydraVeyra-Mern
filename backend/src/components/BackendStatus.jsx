
import { useEffect, useState } from "react";
import api from "../services/api";

function BackendStatus() {
  const [status, setStatus] = useState("Checking...");
  const [isOnline, setIsOnline] = useState(false);

  useEffect(() => {
    api
      .get("/health")
      .then((response) => {
        setStatus(response.data.message);
        setIsOnline(true);
      })
      .catch((error) => {
        console.error("Backend connection error:", error);
        setStatus("Backend connection failed");
        setIsOnline(false);
      });
  }, []);

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-900 p-5 text-white">
      <h2 className="text-lg font-semibold mb-3">
        HydraVeyra Server Connection
      </h2>

      <div className="flex items-center gap-2 mb-2">
        <span
          className={`h-3 w-3 rounded-full ${
            isOnline ? "bg-green-500" : "bg-yellow-500"
          }`}
        />

        <span>
          {isOnline ? "Server Online" : status}
        </span>
      </div>

      <p className="text-sm text-slate-400">
        {status}
      </p>
    </div>
  );
}

export default BackendStatus;
