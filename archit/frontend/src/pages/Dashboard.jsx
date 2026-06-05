import { motion } from "framer-motion";

import SIPCalculator from "../components/SIPCalculator";
import NetWorth from "../components/NetWorth";
import RiskMeter from "../components/RiskMeter";
import AnimatedCharts from "../components/AnimatedCharts";
import Sidebar from "../components/Sidebar";
import InvestmentManager from "../components/InvestmentManager";
import CertificateUpload from "../components/CertificateUpload";
import PortfolioChart from "../components/PortfolioChart";
import StatsCard from "../components/StatsCard";
import AIPortfolioAnalysis from "../components/AIPortfolioAnalysis";

export default function Dashboard() {
  const investments = [];

  return (
    <div style={styles.layout}>
      {/* Animated Background */}
      <div style={styles.bgCircle1}></div>
      <div style={styles.bgCircle2}></div>
      <div style={styles.bgCircle3}></div>

      <Sidebar />

      <div style={styles.container}>
        {/* Header */}

        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={styles.header}
        >
          <div>
            <h1 style={styles.title}>AI Investment Dashboard</h1>

            <p style={styles.subtitle}>
              Smart Portfolio Management • AI Insights • Wealth Tracking
            </p>
          </div>

          <motion.div
            style={styles.profile}
            whileHover={{ scale: 1.05 }}
          >
            🚀 Premium Analytics
          </motion.div>
        </motion.div>

        {/* TOP GRID */}

        <div style={styles.grid}>
          <PremiumCard delay={0.1}>
            <NetWorth investments={investments} />
          </PremiumCard>

          <PremiumCard delay={0.2}>
            <RiskMeter />
          </PremiumCard>

          <PremiumCard delay={0.3}>
            <StatsCard />
          </PremiumCard>

          <PremiumCard delay={0.4}>
            <PortfolioChart />
          </PremiumCard>
        </div>

        {/* Charts */}

        <LargeCard delay={0.5}>
          <AnimatedCharts />
        </LargeCard>

        {/* SIP */}

        <LargeCard delay={0.6}>
          <SIPCalculator />
        </LargeCard>

        {/* AI */}

        <LargeCard delay={0.7}>
          <AIPortfolioAnalysis />
        </LargeCard>

        {/* Investments */}

        <LargeCard delay={0.8}>
          <InvestmentManager />
        </LargeCard>

        {/* Upload */}

        <LargeCard delay={0.9}>
          <CertificateUpload />
        </LargeCard>
      </div>
    </div>
  );
}

/* Premium Small Card */

function PremiumCard({ children, delay }) {
  return (
    <motion.div
      style={styles.card}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={{
        scale: 1.03,
        boxShadow: "0px 20px 60px rgba(99,102,241,0.35)",
      }}
    >
      {children}
    </motion.div>
  );
}

/* Premium Large Card */

function LargeCard({ children, delay }) {
  return (
    <motion.div
      style={styles.largeCard}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={{
        scale: 1.01,
        boxShadow: "0px 20px 80px rgba(59,130,246,0.25)",
      }}
    >
      {children}
    </motion.div>
  );
}

const styles = {
  layout: {
    display: "flex",
    minHeight: "100vh",
    background:
      "linear-gradient(135deg,#020617,#0f172a,#111827,#1e293b)",
    color: "#fff",
    position: "relative",
    overflow: "hidden",
  },

  container: {
    flex: 1,
    padding: "35px",
    zIndex: 2,
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "35px",
  },

  title: {
    fontSize: "40px",
    fontWeight: "800",
    margin: 0,
    background:
      "linear-gradient(90deg,#60a5fa,#818cf8,#22d3ee)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },

  subtitle: {
    color: "#94a3b8",
    marginTop: "8px",
    fontSize: "15px",
  },

  profile: {
    padding: "14px 24px",
    borderRadius: "16px",
    background:
      "linear-gradient(135deg,#4f46e5,#06b6d4)",
    fontWeight: "600",
    cursor: "pointer",
    boxShadow: "0px 10px 40px rgba(99,102,241,0.4)",
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(280px,1fr))",
    gap: "24px",
  },

  card: {
    padding: "24px",
    borderRadius: "24px",

    background: "rgba(255,255,255,0.06)",

    backdropFilter: "blur(25px)",

    border: "1px solid rgba(255,255,255,0.08)",

    boxShadow: "0px 10px 40px rgba(0,0,0,0.3)",

    transition: "all 0.3s ease",
  },

  largeCard: {
    marginTop: "24px",

    padding: "28px",

    borderRadius: "24px",

    background: "rgba(255,255,255,0.06)",

    backdropFilter: "blur(25px)",

    border: "1px solid rgba(255,255,255,0.08)",

    boxShadow: "0px 10px 40px rgba(0,0,0,0.3)",

    transition: "all 0.3s ease",
  },

  /* Background Effects */

  bgCircle1: {
    position: "absolute",
    width: "350px",
    height: "350px",
    background: "#3b82f6",
    filter: "blur(160px)",
    opacity: 0.15,
    top: "-100px",
    left: "-100px",
    borderRadius: "50%",
  },

  bgCircle2: {
    position: "absolute",
    width: "400px",
    height: "400px",
    background: "#8b5cf6",
    filter: "blur(180px)",
    opacity: 0.12,
    right: "-100px",
    top: "150px",
    borderRadius: "50%",
  },

  bgCircle3: {
    position: "absolute",
    width: "300px",
    height: "300px",
    background: "#06b6d4",
    filter: "blur(150px)",
    opacity: 0.1,
    bottom: "-50px",
    left: "40%",
    borderRadius: "50%",
  },
};