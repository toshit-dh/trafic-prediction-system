import { useState } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  Activity,
  AlertCircle,
  TrendingUp,
  MapPin,
  Twitter,
  Clock,
  BarChart3,
} from "lucide-react";

const TrafficPredictionApp = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [selectedCity, setSelectedCity] = useState("bangalore");
  const [timeRange, setTimeRange] = useState("24h");

  // Mock data for traffic flow over time
  const [trafficData, setTrafficData] = useState([
    { time: "00:00", actual: 45, predicted: 42, vehicles: 120 },
    { time: "04:00", actual: 30, predicted: 32, vehicles: 80 },
    { time: "08:00", actual: 180, predicted: 175, vehicles: 450 },
    { time: "12:00", actual: 150, predicted: 155, vehicles: 380 },
    { time: "16:00", actual: 200, predicted: 195, vehicles: 520 },
    { time: "20:00", actual: 170, predicted: 168, vehicles: 420 },
    { time: "23:59", actual: 90, predicted: 88, vehicles: 220 },
  ]);

  // Mock social media data
  const [tweets, setTweets] = useState([
    {
      id: 1,
      text: "Heavy traffic on MG Road near Trinity Circle #BangaloreTraffic",
      location: "MG Road",
      time: "2 min ago",
      severity: "high",
    },
    {
      id: 2,
      text: "Accident reported on Outer Ring Road causing delays",
      location: "ORR",
      time: "5 min ago",
      severity: "critical",
    },
    {
      id: 3,
      text: "Road work in progress on Hosur Road, expect delays",
      location: "Hosur Road",
      time: "12 min ago",
      severity: "medium",
    },
    {
      id: 4,
      text: "Traffic moving smoothly on Electronic City flyover",
      location: "E-City",
      time: "18 min ago",
      severity: "low",
    },
  ]);

  // Congestion levels by area
  const congestionData = [
    { area: "MG Road", level: 85 },
    { area: "Silk Board", level: 92 },
    { area: "ORR", level: 78 },
    { area: "Whitefield", level: 65 },
    { area: "Koramangala", level: 88 },
  ];

  // Model performance metrics
  const metrics = {
    mse: 4.773,
    rmse: 2.176,
    r2Score: 0.847,
  };

  const COLORS = ["#ef4444", "#f59e0b", "#10b981", "#3b82f6"];

  const getSeverityColor = (severity) => {
    switch (severity) {
      case "critical":
        return "#ef4444";
      case "high":
        return "#f59e0b";
      case "medium":
        return "#fbbf24";
      case "low":
        return "#10b981";
      default:
        return "#6b7280";
    }
  };

  const getCongestioColor = (level) => {
    if (level >= 80) return "#ef4444";
    if (level >= 60) return "#f59e0b";
    if (level >= 40) return "#fbbf24";
    return "#10b981";
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      {/* Header */}
      <header
        style={{
          background: "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(10px)",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
          padding: "1rem 2rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <div
            style={{
              width: "48px",
              height: "48px",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              borderRadius: "12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 4px 12px rgba(102, 126, 234, 0.4)",
            }}
          >
            <Activity color="white" size={28} />
          </div>
          <div>
            <h1
              style={{
                margin: 0,
                fontSize: "1.5rem",
                color: "#1f2937",
                fontWeight: "700",
              }}
            >
              TrafficAI
            </h1>
            <p style={{ margin: 0, fontSize: "0.875rem", color: "#6b7280" }}>
              Real-Time Traffic Prediction System
            </p>
          </div>
        </div>
        <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            style={{
              padding: "0.5rem 1rem",
              borderRadius: "8px",
              border: "2px solid #e5e7eb",
              fontSize: "0.875rem",
              cursor: "pointer",
              outline: "none",
            }}
          >
            <option value="bangalore">Bangalore</option>
            <option value="mumbai">Mumbai</option>
            <option value="delhi">Delhi</option>
          </select>
          <div
            style={{
              background: "#10b981",
              color: "white",
              padding: "0.5rem 1rem",
              borderRadius: "8px",
              fontSize: "0.875rem",
              fontWeight: "600",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            <div
              style={{
                width: "8px",
                height: "8px",
                background: "white",
                borderRadius: "50%",
                animation: "pulse 2s infinite",
              }}
            />
            Live
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div
        style={{
          background: "white",
          padding: "0 2rem",
          borderBottom: "2px solid #e5e7eb",
        }}
      >
        <div style={{ display: "flex", gap: "2rem" }}>
          {["dashboard", "analytics", "social-feed", "predictions"].map(
            (tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: "1rem 1.5rem",
                  background: "none",
                  border: "none",
                  borderBottom:
                    activeTab === tab
                      ? "3px solid #667eea"
                      : "3px solid transparent",
                  color: activeTab === tab ? "#667eea" : "#6b7280",
                  fontWeight: "600",
                  fontSize: "0.875rem",
                  textTransform: "capitalize",
                  cursor: "pointer",
                  transition: "all 0.3s",
                }}
              >
                {tab.replace("-", " ")}
              </button>
            )
          )}
        </div>
      </div>

      {/* Main Content */}
      <main style={{ padding: "2rem" }}>
        {activeTab === "dashboard" && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {/* Stats Cards */}
            <div
              style={{
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                borderRadius: "16px",
                padding: "1.5rem",
                color: "white",
                boxShadow: "0 10px 30px rgba(102, 126, 234, 0.3)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "start",
                }}
              >
                <div>
                  <p style={{ margin: 0, opacity: 0.9, fontSize: "0.875rem" }}>
                    Congestion Level
                  </p>
                  <h2
                    style={{
                      margin: "0.5rem 0",
                      fontSize: "2.5rem",
                      fontWeight: "700",
                    }}
                  >
                    71%
                  </h2>
                  <p style={{ margin: 0, fontSize: "0.875rem", opacity: 0.9 }}>
                    Peak: Friday 7-8 PM
                  </p>
                </div>
                <TrendingUp size={32} />
              </div>
            </div>

            <div
              style={{
                background: "white",
                borderRadius: "16px",
                padding: "1.5rem",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "start",
                }}
              >
                <div>
                  <p
                    style={{
                      margin: 0,
                      color: "#6b7280",
                      fontSize: "0.875rem",
                    }}
                  >
                    Active Incidents
                  </p>
                  <h2
                    style={{
                      margin: "0.5rem 0",
                      fontSize: "2.5rem",
                      fontWeight: "700",
                      color: "#1f2937",
                    }}
                  >
                    12
                  </h2>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "0.875rem",
                      color: "#10b981",
                    }}
                  >
                    ↓ 3 from last hour
                  </p>
                </div>
                <div
                  style={{
                    background: "#fee2e2",
                    padding: "0.75rem",
                    borderRadius: "12px",
                  }}
                >
                  <AlertCircle size={32} color="#ef4444" />
                </div>
              </div>
            </div>

            <div
              style={{
                background: "white",
                borderRadius: "16px",
                padding: "1.5rem",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "start",
                }}
              >
                <div>
                  <p
                    style={{
                      margin: 0,
                      color: "#6b7280",
                      fontSize: "0.875rem",
                    }}
                  >
                    Model Accuracy
                  </p>
                  <h2
                    style={{
                      margin: "0.5rem 0",
                      fontSize: "2.5rem",
                      fontWeight: "700",
                      color: "#1f2937",
                    }}
                  >
                    84.7%
                  </h2>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "0.875rem",
                      color: "#6b7280",
                    }}
                  >
                    R² Score: 0.847
                  </p>
                </div>
                <div
                  style={{
                    background: "#dbeafe",
                    padding: "0.75rem",
                    borderRadius: "12px",
                  }}
                >
                  <BarChart3 size={32} color="#3b82f6" />
                </div>
              </div>
            </div>

            {/* Traffic Flow Chart */}
            <div
              style={{
                background: "white",
                borderRadius: "16px",
                padding: "1.5rem",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
                gridColumn: "span 2",
              }}
            >
              <div style={{ marginBottom: "1.5rem" }}>
                <h3
                  style={{
                    margin: 0,
                    fontSize: "1.25rem",
                    color: "#1f2937",
                    fontWeight: "600",
                  }}
                >
                  Traffic Flow Prediction
                </h3>
                <p
                  style={{
                    margin: "0.25rem 0 0 0",
                    fontSize: "0.875rem",
                    color: "#6b7280",
                  }}
                >
                  Actual vs Predicted - Last 24 Hours
                </p>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={trafficData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis
                    dataKey="time"
                    stroke="#6b7280"
                    style={{ fontSize: "0.75rem" }}
                  />
                  <YAxis stroke="#6b7280" style={{ fontSize: "0.75rem" }} />
                  <Tooltip
                    contentStyle={{
                      background: "white",
                      border: "none",
                      borderRadius: "8px",
                      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="actual"
                    stroke="#667eea"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                    name="Actual Flow"
                  />
                  <Line
                    type="monotone"
                    dataKey="predicted"
                    stroke="#10b981"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                    name="Predicted Flow"
                    strokeDasharray="5 5"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Congestion Levels */}
            <div
              style={{
                background: "white",
                borderRadius: "16px",
                padding: "1.5rem",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
              }}
            >
              <h3
                style={{
                  margin: "0 0 1.5rem 0",
                  fontSize: "1.25rem",
                  color: "#1f2937",
                  fontWeight: "600",
                }}
              >
                Area Congestion Levels
              </h3>
              {congestionData.map((area, idx) => (
                <div key={idx} style={{ marginBottom: "1rem" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "0.5rem",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "0.875rem",
                        color: "#1f2937",
                        fontWeight: "500",
                      }}
                    >
                      {area.area}
                    </span>
                    <span
                      style={{
                        fontSize: "0.875rem",
                        color: "#6b7280",
                        fontWeight: "600",
                      }}
                    >
                      {area.level}%
                    </span>
                  </div>
                  <div
                    style={{
                      height: "8px",
                      background: "#f3f4f6",
                      borderRadius: "4px",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${area.level}%`,
                        height: "100%",
                        background: getCongestioColor(area.level),
                        transition: "width 0.3s ease",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "social-feed" && (
          <div
            style={{
              maxWidth: "900px",
              margin: "0 auto",
            }}
          >
            <div
              style={{
                background: "white",
                borderRadius: "16px",
                padding: "1.5rem",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
                marginBottom: "1.5rem",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                  marginBottom: "1rem",
                }}
              >
                <Twitter size={24} color="#1DA1F2" />
                <h3
                  style={{
                    margin: 0,
                    fontSize: "1.25rem",
                    color: "#1f2937",
                    fontWeight: "600",
                  }}
                >
                  Live Social Media Feed
                </h3>
              </div>
              <p style={{ margin: 0, fontSize: "0.875rem", color: "#6b7280" }}>
                Real-time traffic updates from Twitter using Apache Kafka
                streaming
              </p>
            </div>

            {tweets.map((tweet) => (
              <div
                key={tweet.id}
                style={{
                  background: "white",
                  borderRadius: "16px",
                  padding: "1.5rem",
                  marginBottom: "1rem",
                  boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
                  borderLeft: `4px solid ${getSeverityColor(tweet.severity)}`,
                  transition: "transform 0.2s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "translateX(4px)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "translateX(0)")
                }
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "start",
                    marginBottom: "0.75rem",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                  >
                    <MapPin size={16} color="#6b7280" />
                    <span
                      style={{
                        fontSize: "0.875rem",
                        fontWeight: "600",
                        color: "#1f2937",
                      }}
                    >
                      {tweet.location}
                    </span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                  >
                    <Clock size={14} color="#6b7280" />
                    <span style={{ fontSize: "0.75rem", color: "#6b7280" }}>
                      {tweet.time}
                    </span>
                  </div>
                </div>
                <p
                  style={{
                    margin: 0,
                    color: "#374151",
                    fontSize: "0.938rem",
                    lineHeight: "1.6",
                  }}
                >
                  {tweet.text}
                </p>
                <div
                  style={{
                    marginTop: "0.75rem",
                    display: "inline-block",
                    padding: "0.25rem 0.75rem",
                    background: `${getSeverityColor(tweet.severity)}20`,
                    color: getSeverityColor(tweet.severity),
                    borderRadius: "6px",
                    fontSize: "0.75rem",
                    fontWeight: "600",
                    textTransform: "uppercase",
                  }}
                >
                  {tweet.severity}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "analytics" && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
              gap: "1.5rem",
            }}
          >
            <div
              style={{
                background: "white",
                borderRadius: "16px",
                padding: "1.5rem",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
              }}
            >
              <h3
                style={{
                  margin: "0 0 1.5rem 0",
                  fontSize: "1.25rem",
                  color: "#1f2937",
                  fontWeight: "600",
                }}
              >
                Model Performance Metrics
              </h3>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.5rem",
                }}
              >
                <div
                  style={{
                    padding: "1.5rem",
                    background:
                      "linear-gradient(135deg, #667eea15 0%, #764ba215 100%)",
                    borderRadius: "12px",
                    border: "2px solid #667eea30",
                  }}
                >
                  <p
                    style={{
                      margin: "0 0 0.5rem 0",
                      fontSize: "0.875rem",
                      color: "#6b7280",
                    }}
                  >
                    Mean Square Error (MSE)
                  </p>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "2rem",
                      fontWeight: "700",
                      color: "#667eea",
                    }}
                  >
                    {metrics.mse}
                  </p>
                </div>
                <div
                  style={{
                    padding: "1.5rem",
                    background:
                      "linear-gradient(135deg, #10b98115 0%, #059b6915 100%)",
                    borderRadius: "12px",
                    border: "2px solid #10b98130",
                  }}
                >
                  <p
                    style={{
                      margin: "0 0 0.5rem 0",
                      fontSize: "0.875rem",
                      color: "#6b7280",
                    }}
                  >
                    Root Mean Square Error (RMSE)
                  </p>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "2rem",
                      fontWeight: "700",
                      color: "#10b981",
                    }}
                  >
                    {metrics.rmse}
                  </p>
                </div>
                <div
                  style={{
                    padding: "1.5rem",
                    background:
                      "linear-gradient(135deg, #3b82f615 0%, #2563eb15 100%)",
                    borderRadius: "12px",
                    border: "2px solid #3b82f630",
                  }}
                >
                  <p
                    style={{
                      margin: "0 0 0.5rem 0",
                      fontSize: "0.875rem",
                      color: "#6b7280",
                    }}
                  >
                    R² Score
                  </p>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "2rem",
                      fontWeight: "700",
                      color: "#3b82f6",
                    }}
                  >
                    {metrics.r2Score}
                  </p>
                </div>
              </div>
            </div>

            <div
              style={{
                background: "white",
                borderRadius: "16px",
                padding: "1.5rem",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
              }}
            >
              <h3
                style={{
                  margin: "0 0 1.5rem 0",
                  fontSize: "1.25rem",
                  color: "#1f2937",
                  fontWeight: "600",
                }}
              >
                Hourly Vehicle Count
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={trafficData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis
                    dataKey="time"
                    stroke="#6b7280"
                    style={{ fontSize: "0.75rem" }}
                  />
                  <YAxis stroke="#6b7280" style={{ fontSize: "0.75rem" }} />
                  <Tooltip
                    contentStyle={{
                      background: "white",
                      border: "none",
                      borderRadius: "8px",
                      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                    }}
                  />
                  <Bar
                    dataKey="vehicles"
                    fill="#667eea"
                    radius={[8, 8, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {activeTab === "predictions" && (
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
            }}
          >
            <div
              style={{
                background: "white",
                borderRadius: "16px",
                padding: "2rem",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
              }}
            >
              <h3
                style={{
                  margin: "0 0 1rem 0",
                  fontSize: "1.5rem",
                  color: "#1f2937",
                  fontWeight: "600",
                }}
              >
                Ensemble Neural Network Predictions
              </h3>
              <p
                style={{
                  margin: "0 0 2rem 0",
                  fontSize: "0.938rem",
                  color: "#6b7280",
                  lineHeight: "1.6",
                }}
              >
                Using Apache Spark, Kafka streaming, and ensemble deep learning
                models for accurate traffic flow prediction
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                  gap: "1rem",
                  marginBottom: "2rem",
                }}
              >
                <div
                  style={{
                    padding: "1.5rem",
                    background: "#f9fafb",
                    borderRadius: "12px",
                    border: "2px solid #e5e7eb",
                  }}
                >
                  <p
                    style={{
                      margin: "0 0 0.5rem 0",
                      fontSize: "0.875rem",
                      color: "#6b7280",
                      fontWeight: "500",
                    }}
                  >
                    Next Hour Prediction
                  </p>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "1.75rem",
                      fontWeight: "700",
                      color: "#1f2937",
                    }}
                  >
                    Heavy Traffic
                  </p>
                  <p
                    style={{
                      margin: "0.5rem 0 0 0",
                      fontSize: "0.875rem",
                      color: "#ef4444",
                    }}
                  >
                    85% congestion expected
                  </p>
                </div>
                <div
                  style={{
                    padding: "1.5rem",
                    background: "#f9fafb",
                    borderRadius: "12px",
                    border: "2px solid #e5e7eb",
                  }}
                >
                  <p
                    style={{
                      margin: "0 0 0.5rem 0",
                      fontSize: "0.875rem",
                      color: "#6b7280",
                      fontWeight: "500",
                    }}
                  >
                    Peak Time Today
                  </p>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "1.75rem",
                      fontWeight: "700",
                      color: "#1f2937",
                    }}
                  >
                    7:00 - 8:00 PM
                  </p>
                  <p
                    style={{
                      margin: "0.5rem 0 0 0",
                      fontSize: "0.875rem",
                      color: "#f59e0b",
                    }}
                  >
                    Plan accordingly
                  </p>
                </div>
                <div
                  style={{
                    padding: "1.5rem",
                    background: "#f9fafb",
                    borderRadius: "12px",
                    border: "2px solid #e5e7eb",
                  }}
                >
                  <p
                    style={{
                      margin: "0 0 0.5rem 0",
                      fontSize: "0.875rem",
                      color: "#6b7280",
                      fontWeight: "500",
                    }}
                  >
                    Recommended Route
                  </p>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "1.75rem",
                      fontWeight: "700",
                      color: "#1f2937",
                    }}
                  >
                    Alt Route 2
                  </p>
                  <p
                    style={{
                      margin: "0.5rem 0 0 0",
                      fontSize: "0.875rem",
                      color: "#10b981",
                    }}
                  >
                    Save 15 minutes
                  </p>
                </div>
              </div>

              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={trafficData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis
                    dataKey="time"
                    stroke="#6b7280"
                    style={{ fontSize: "0.875rem" }}
                  />
                  <YAxis stroke="#6b7280" style={{ fontSize: "0.875rem" }} />
                  <Tooltip
                    contentStyle={{
                      background: "white",
                      border: "none",
                      borderRadius: "8px",
                      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="actual"
                    stroke="#667eea"
                    strokeWidth={3}
                    dot={{ r: 5 }}
                    name="Actual Traffic"
                  />
                  <Line
                    type="monotone"
                    dataKey="predicted"
                    stroke="#10b981"
                    strokeWidth={3}
                    dot={{ r: 5 }}
                    name="Predicted Traffic"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </main>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
};

export default TrafficPredictionApp;
