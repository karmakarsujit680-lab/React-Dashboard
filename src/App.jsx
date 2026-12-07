import React, { useMemo, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";

import {
  LineChart,
  Line,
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

// ----------------------
// Sample Data
// ----------------------

const orders = [
  {
    id: "#ORD001",
    customer: "John Smith",
    category: "Electronics",
    amount: 1200,
    status: "Completed",
    date: "2026-10-01",
  },
  {
    id: "#ORD002",
    customer: "Sarah Wilson",
    category: "Fashion",
    amount: 850,
    status: "Processing",
    date: "2026-10-02",
  },
  {
    id: "#ORD003",
    customer: "David Brown",
    category: "Electronics",
    amount: 1500,
    status: "Pending",
    date: "2026-10-03",
  },
  {
    id: "#ORD004",
    customer: "Emma Davis",
    category: "Home",
    amount: 650,
    status: "Completed",
    date: "2026-10-04",
  },
  {
    id: "#ORD005",
    customer: "Michael Lee",
    category: "Fashion",
    amount: 950,
    status: "Cancelled",
    date: "2026-10-05",
  },
  {
    id: "#ORD006",
    customer: "Olivia Martin",
    category: "Electronics",
    amount: 2200,
    status: "Completed",
    date: "2026-10-06",
  },
];

const salesData = [
  { month: "Jan", revenue: 4200, sales: 2400 },
  { month: "Feb", revenue: 5200, sales: 3100 },
  { month: "Mar", revenue: 4800, sales: 2800 },
  { month: "Apr", revenue: 6200, sales: 3900 },
  { month: "May", revenue: 7100, sales: 4500 },
  { month: "Jun", revenue: 6800, sales: 4200 },
  { month: "Jul", revenue: 8200, sales: 5200 },
  { month: "Aug", revenue: 9000, sales: 5900 },
  { month: "Sep", revenue: 9800, sales: 6300 },
  { month: "Oct", revenue: 11000, sales: 7200 },
];

const statusColors = {
  Completed: "#4caf50",
  Processing: "#2196f3",
  Pending: "#ff9800",
  Cancelled: "#f44336",
};

// ----------------------
// Stat Card
// ----------------------

function StatCard({ title, value, icon, description }) {
  return (
    <Card
      sx={{
        height: "100%",
        borderRadius: 3,
        boxShadow: 3,
      }}
    >
      <CardContent>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Box>
            <Typography color="text.secondary" variant="body2">
              {title}
            </Typography>

            <Typography
              variant="h4"
              fontWeight="bold"
              sx={{ mt: 1 }}
            >
              {value}
            </Typography>

            <Typography
              variant="body2"
              color="success.main"
              sx={{ mt: 1 }}
            >
              {description}
            </Typography>
          </Box>

          <Typography sx={{ fontSize: 40 }}>
            {icon}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}

// ----------------------
// Status Component
// ----------------------

function StatusIndicator({ status, count }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        mb: 2,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <Box
          sx={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            backgroundColor: statusColors[status],
            mr: 1.5,
          }}
        />

        <Typography>{status}</Typography>
      </Box>

      <Chip label={count} size="small" />
    </Box>
  );
}

// ----------------------
// Main App
// ----------------------

function App() {
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [date, setDate] = useState("");

  // ----------------------
  // Filter Orders
  // ----------------------

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const categoryMatch =
        category === "All" || order.category === category;

      const statusMatch =
        status === "All" || order.status === status;

      const dateMatch =
        date === "" || order.date === date;

      return categoryMatch && statusMatch && dateMatch;
    });
  }, [category, status, date]);

  // ----------------------
  // Dashboard Statistics
  // ----------------------

  const totalRevenue = filteredOrders.reduce(
    (total, order) => total + order.amount,
    0
  );

  const totalOrders = filteredOrders.length;

  const totalSales = filteredOrders.reduce(
    (total, order) => total + order.amount,
    0
  );

  const customers = new Set(
    filteredOrders.map((order) => order.customer)
  ).size;

  // ----------------------
  // Status Counts
  // ----------------------

  const completed = filteredOrders.filter(
    (o) => o.status === "Completed"
  ).length;

  const processing = filteredOrders.filter(
    (o) => o.status === "Processing"
  ).length;

  const pending = filteredOrders.filter(
    (o) => o.status === "Pending"
  ).length;

  const cancelled = filteredOrders.filter(
    (o) => o.status === "Cancelled"
  ).length;

  const pieData = [
    {
      name: "Completed",
      value: completed,
    },
    {
      name: "Processing",
      value: processing,
    },
    {
      name: "Pending",
      value: pending,
    },
    {
      name: "Cancelled",
      value: cancelled,
    },
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#f5f7fb",
        p: { xs: 2, md: 4 },
      }}
    >
      {/* Header */}

      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h4"
          fontWeight="bold"
          gutterBottom
        >
          Analytics Dashboard
        </Typography>

        <Typography color="text.secondary">
          Order Management System
        </Typography>
      </Box>

      {/* Filters */}

      <Card
        sx={{
          mb: 4,
          borderRadius: 3,
          boxShadow: 2,
        }}
      >
        <CardContent>
          <Typography
            variant="h6"
            fontWeight="bold"
            sx={{ mb: 2 }}
          >
            Filters
          </Typography>

          <Grid container spacing={2}>
            {/* Date */}

            <Grid size={{ xs: 12, md: 4 }}>
              <TextField
                fullWidth
                type="date"
                label="Date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                InputLabelProps={{
                  shrink: true,
                }}
              />
            </Grid>

            {/* Category */}

            <Grid size={{ xs: 12, md: 4 }}>
              <FormControl fullWidth>
                <InputLabel>Category</InputLabel>

                <Select
                  value={category}
                  label="Category"
                  onChange={(e) =>
                    setCategory(e.target.value)
                  }
                >
                  <MenuItem value="All">All Categories</MenuItem>
                  <MenuItem value="Electronics">
                    Electronics
                  </MenuItem>
                  <MenuItem value="Fashion">
                    Fashion
                  </MenuItem>
                  <MenuItem value="Home">
                    Home
                  </MenuItem>
                </Select>
              </FormControl>
            </Grid>

            {/* Status */}

            <Grid size={{ xs: 12, md: 4 }}>
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>

                <Select
                  value={status}
                  label="Status"
                  onChange={(e) =>
                    setStatus(e.target.value)
                  }
                >
                  <MenuItem value="All">
                    All Statuses
                  </MenuItem>
                  <MenuItem value="Completed">
                    Completed
                  </MenuItem>
                  <MenuItem value="Processing">
                    Processing
                  </MenuItem>
                  <MenuItem value="Pending">
                    Pending
                  </MenuItem>
                  <MenuItem value="Cancelled">
                    Cancelled
                  </MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Statistics */}

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Revenue"
            value={`$${totalRevenue.toLocaleString()}`}
            icon="💰"
            description="+12.5% from last month"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Sales"
            value={`$${totalSales.toLocaleString()}`}
            icon="📈"
            description="+8.2% from last month"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Orders"
            value={totalOrders}
            icon="🛒"
            description="+5.4% from last month"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Customers"
            value={customers}
            icon="👥"
            description="+10.1% from last month"
          />
        </Grid>
      </Grid>

      {/* Charts */}

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Line Chart */}

        <Grid size={{ xs: 12, md: 8 }}>
          <Card
            sx={{
              height: 450,
              borderRadius: 3,
              boxShadow: 3,
            }}
          >
            <CardContent sx={{ height: "100%" }}>
              <Typography
                variant="h6"
                fontWeight="bold"
                sx={{ mb: 2 }}
              >
                Revenue / Sales Trend
              </Typography>

              <ResponsiveContainer
                width="100%"
                height="90%"
              >
                <LineChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis dataKey="month" />

                  <YAxis />

                  <Tooltip />

                  <Legend />

                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#1976d2"
                    strokeWidth={3}
                    name="Revenue"
                  />

                  <Line
                    type="monotone"
                    dataKey="sales"
                    stroke="#2e7d32"
                    strokeWidth={3}
                    name="Sales"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Pie Chart */}

        <Grid size={{ xs: 12, md: 4 }}>
          <Card
            sx={{
              height: 450,
              borderRadius: 3,
              boxShadow: 3,
            }}
          >
            <CardContent sx={{ height: "100%" }}>
              <Typography
                variant="h6"
                fontWeight="bold"
                sx={{ mb: 2 }}
              >
                Order Status
              </Typography>

              <ResponsiveContainer
                width="100%"
                height="65%"
              >
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    dataKey="value"
                    label
                  >
                    {pieData.map((entry) => (
                      <Cell
                        key={entry.name}
                        fill={statusColors[entry.name]}
                      />
                    ))}
                  </Pie>

                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>

              <StatusIndicator
                status="Completed"
                count={completed}
              />

              <StatusIndicator
                status="Processing"
                count={processing}
              />

              <StatusIndicator
                status="Pending"
                count={pending}
              />

              <StatusIndicator
                status="Cancelled"
                count={cancelled}
              />
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Recent Orders */}

      <Card
        sx={{
          borderRadius: 3,
          boxShadow: 3,
        }}
      >
        <CardContent>
          <Typography
            variant="h6"
            fontWeight="bold"
            sx={{ mb: 2 }}
          >
            Recent Orders
          </Typography>

          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>
                    <b>Order ID</b>
                  </TableCell>

                  <TableCell>
                    <b>Customer</b>
                  </TableCell>

                  <TableCell>
                    <b>Category</b>
                  </TableCell>

                  <TableCell>
                    <b>Amount</b>
                  </TableCell>

                  <TableCell>
                    <b>Status</b>
                  </TableCell>

                  <TableCell>
                    <b>Date</b>
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {filteredOrders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell>{order.id}</TableCell>

                    <TableCell>
                      {order.customer}
                    </TableCell>

                    <TableCell>
                      {order.category}
                    </TableCell>

                    <TableCell>
                      ${order.amount.toLocaleString()}
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={order.status}
                        size="small"
                        sx={{
                          backgroundColor:
                            statusColors[order.status],
                          color: "white",
                          fontWeight: "bold",
                        }}
                      />
                    </TableCell>

                    <TableCell>
                      {order.date}
                    </TableCell>
                  </TableRow>
                ))}

                {filteredOrders.length === 0 && (
                  <TableRow>
                    <TableCell
                      colSpan={6}
                      align="center"
                    >
                      No orders found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  );
}

export default App;