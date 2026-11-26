import { MapPin, Waves, Activity, Database } from "lucide-react";

import StatCard from "../components/dashboard/StatCard";
import RiverOverview from "../components/dashboard/RiverOverview";
import RecentReadings from "../components/dashboard/RecentReadings";

function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800">
          Welcome to HydroVeyra AI
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Your centralized water quality monitoring dashboard.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Districts"
          value="03"
          description="Districts registered"
          icon={<MapPin size={24} />}
          color="bg-blue-100 text-blue-600"
        />

        <StatCard
          title="Total Rivers"
          value="06"
          description="Rivers registered"
          icon={<Waves size={24} />}
          color="bg-cyan-100 text-cyan-600"
        />

        <StatCard
          title="Sampling Locations"
          value="12"
          description="Monitoring stations"
          icon={<Activity size={24} />}
          color="bg-green-100 text-green-600"
        />

        <StatCard
          title="Total Readings"
          value="250"
          description="Water samples recorded"
          icon={<Database size={24} />}
          color="bg-purple-100 text-purple-600"
        />
      </div>

      {/* River Overview */}
      <RiverOverview />

      {/* Recent Readings */}
      <RecentReadings />
    </div>
  );
}

export default Dashboard;