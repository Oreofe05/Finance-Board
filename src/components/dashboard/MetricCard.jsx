import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

import Card from "../ui/Card";
import Badge from "../ui/Badge";
import Sparkline from "./Sparkline";

const colors = {
  emerald: "#10B981",
  purple: "#8B5CF6",
  cyan: "#06B6D4",
  rose: "#F43F5E",
};

const MetricCard = ({ metric }) => {
  const color =
    colors[metric.color] || colors.emerald;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      transition={{
        duration: 0.3,
        type: "spring",
        stiffness: 250,
        damping: 20,
      }}
    >
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
              {metric.short}
            </p>

            <h2 className="mt-4 text-4xl font-bold tracking-tight">
              {metric.value}
            </h2>

            <p className="mt-2 text-zinc-400">
              {metric.title}
            </p>
          </div>

          <Badge positive={metric.positive}>
            <span className="flex items-center gap-1">
              {metric.positive ? (
                <ArrowUpRight size={14} />
              ) : (
                <ArrowDownRight size={14} />
              )}

              {metric.change}
            </span>
          </Badge>
        </div>

        <div className="mt-8">
          <Sparkline color={color} />
        </div>
      </Card>
    </motion.div>
  );
};

export default MetricCard;