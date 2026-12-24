
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { ArrowBack, Edit, Person } from "@mui/icons-material";

import {
  Avatar,
  Box,
  Button,
  Divider,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import OrderService from "../order/service/OrderService";
import CreateOrderDialog from "../order/components/CreateOrderDialog";

const PRESCRIPTION_COLUMNS = [
  { key: "sphere", label: "Sphere (DS)" },
  { key: "cylinder", label: "Cylinder (DC)" },
  { key: "axis", label: "Axis (°)" },
  { key: "add", label: "Add (DS)" },
  { key: "prism", label: "Prism" },
  { key: "base", label: "Base" },
  { key: "vaWithRx", label: "VA with Rx" },
  { key: "lensType", label: "Lens Type" },
];

const SingleOrder = () => {
  const { srNo } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editLoading, setEditLoading] = useState(false);
  const [editError, setEditError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchOrder = async () => {
      try {
        setLoading(true);

        const response = await OrderService.getOrders();

        if (!response?.success || !Array.isArray(response.data)) {
          throw new Error(response?.message || "Unable to fetch orders.");
        }

        const selectedOrder = response.data.find(
          (item) => String(item.srNo) === String(srNo)
        );

        if (active) {
          setOrder(selectedOrder || null);
        }
      } catch (error) {
        console.error("Unable to fetch order:", error);

        if (active) {
          setOrder(null);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchOrder();

    return () => {
      active = false;
    };
  }, [srNo]);

  const handleOpenEdit = async () => {
    try {
      setEditLoading(true);
      setEditError("");

      const response = await OrderService.getOrders();

      if (!response?.success || !Array.isArray(response.data)) {
        throw new Error(response?.message || "Unable to fetch order details.");
      }

      const latestOrder = response.data.find(
        (item) => String(item.srNo) === String(srNo)
      );

      if (!latestOrder) {
        throw new Error("Order not found.");
      }

      setOrder(latestOrder);
      setEditDialogOpen(true);
    } catch (error) {
      console.error("Unable to load order for editing:", error);
      setEditError(error?.message || "Unable to load order details.");
    } finally {
      setEditLoading(false);
    }
  };

  const handleUpdateOrder = async (payload) => {
    const response = await OrderService.updateOrder({
      ...payload,
      srNo,
    });

    if (!response?.success || !response.data) {
      throw new Error(response?.message || "Unable to update order.");
    }

    setOrder(response.data);
    setEditDialogOpen(false);
    setEditError("");
  };

  if (loading) {
    return <Box sx={{ p: 4 }}>Loading order...</Box>;
  }

  if (!order) {
    return (
      <Box sx={{ p: 4 }}>
        <Typography variant="h6">Order not found</Typography>

        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate("/orders")}
          sx={{ mt: 2 }}
        >
          Back to Orders
        </Button>
      </Box>
    );
  }

  const prescription = order.prescription || {};

  const eyeRows = [
    {
      label: "Right Eye (OD)",
      values: {
        ...(prescription.rightEye || {}),
        lensType:
          prescription.rightEye?.lensType || order.lensType || "—",
      },
    },
    {
      label: "Left Eye (OS)",
      values: {
        ...(prescription.leftEye || {}),
        lensType:
          prescription.leftEye?.lensType || order.lensType || "—",
      },
    },
  ];

  const orderDetails = [
    { label: "Order Date", value: order.orderDate || "—" },
    { label: "Quantity", value: order.quantity || "—" },
    { label: "Price", value: order.price || "—" },
  ];

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        p: { xs: 2, sm: 3, md: 4 },
        width: "100%",
        minWidth: 0,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          border: 1,
          borderColor: "divider",
          borderRadius: 2,
          overflow: "hidden",
        }}
      >
        {/* Order Header */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 3,
            p: { xs: 2, md: 3 },
          }}
        >
          {/* Back Button, Profile and Patient Information */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              flex: "1 1 220px",
              minWidth: 0,
            }}
          >
            {/* Back to Orders */}
            <IconButton
              size="small"
              color="inherit"
              onClick={() => navigate("/orders")}
              aria-label="Back to orders"
              sx={{
                flexShrink: 0,
                mr: 0.5,
              }}
            >
              <ArrowBack />
            </IconButton>

            {/* Patient Profile */}
            <Avatar
              sx={{
                width: 64,
                height: 64,
                flexShrink: 0,
                bgcolor: "primary.main",
                color: "primary.contrastText",
              }}
            >
              <Person sx={{ fontSize: 42 }} />
            </Avatar>

            {/* Patient and Order Information */}
            <Box sx={{ minWidth: 0 }}>
              <Typography fontSize={16} fontWeight={500} color="text.primary">
                {order.patientName}
              </Typography>

              <Typography fontSize={16} color="text.primary">
                Order ID: {order.srNo}
              </Typography>
            </Box>
          </Box>

          {/* Order Details and Edit Button */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: { xs: 2, md: 4 },
              ml: "auto",
            }}
          >
            {orderDetails.map((detail) => (
              <Box
                key={detail.label}
                sx={{ minWidth: { xs: 85, sm: 100 } }}
              >
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 0.5 }}
                >
                  {detail.label}
                </Typography>

                <Typography fontSize={15} fontWeight={600} color="text.primary">
                  {detail.value}
                </Typography>
              </Box>
            ))}

            <Button
              variant="outlined"
              color="primary"
              startIcon={<Edit />}
              onClick={handleOpenEdit}
              disabled={editLoading}
              sx={{
                textTransform: "none",
                whiteSpace: "nowrap",
                ml: { xs: 0, md: 1 },
              }}
            >
              {editLoading ? "Loading..." : "Edit Order"}
            </Button>
          </Box>
        </Box>

        {editError && (
          <Box sx={{ px: 3, pb: 2 }}>
            <Typography color="error" variant="body2">
              {editError}
            </Typography>
          </Box>
        )}

        <Divider />

        {/* Prescription Details */}
        <Box sx={{ p: { xs: 2, md: 3 } }}>
          <Box
            sx={{
              backgroundColor: "action.selected",
              borderLeft: 4,
              borderColor: "primary.main",
              px: 1.5,
              py: 0.8,
              mb: 1.5,
            }}
          >
            <Typography fontSize={15} fontWeight={800} color="primary.main">
              CURRENT SPECTACLE / CONTACT LENS PRESCRIPTION
            </Typography>
          </Box>

          <TableContainer
            component={Paper}
            elevation={0}
            sx={{
              border: 1,
              borderColor: "divider",
              borderRadius: 1,
              overflowX: "auto",
            }}
          >
            <Table
              size="small"
              sx={{
                minWidth: 900,
                "& th, & td": {
                  border: 1,
                  borderColor: "divider",
                  textAlign: "center",
                  px: 1,
                  py: 1.5,
                  fontSize: 12,
                },
              }}
            >
              <TableHead>
                <TableRow sx={{ backgroundColor: "action.selected" }}>
                  <TableCell
                    sx={{
                      fontWeight: 800,
                      color: "primary.main",
                      minWidth: 125,
                    }}
                  >
                    Eye
                  </TableCell>

                  {PRESCRIPTION_COLUMNS.map((column) => (
                    <TableCell
                      key={column.key}
                      sx={{
                        fontWeight: 800,
                        color: "primary.main",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {column.label}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>

              <TableBody>
                {eyeRows.map((eye) => (
                  <TableRow key={eye.label}>
                    <TableCell
                      sx={{
                        fontWeight: 700,
                        color: "primary.main",
                        backgroundColor: "action.selected",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {eye.label}
                    </TableCell>

                    {PRESCRIPTION_COLUMNS.map((column) => (
                      <TableCell key={column.key}>
                        {eye.values[column.key] || "—"}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      </Paper>

      {/* Edit Order Dialog */}
      <CreateOrderDialog
        open={editDialogOpen}
        onClose={() => setEditDialogOpen(false)}
        onUpdate={handleUpdateOrder}
        initialData={order}
        patientOptions={[order.patientName]}
      />
    </Box>
  );
};

export default SingleOrder;
