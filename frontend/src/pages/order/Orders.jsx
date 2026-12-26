
import React, { useMemo, useState } from "react";
import {
  Box,
  Typography,
} from "@mui/material";

import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";

import {
  endOfDay,
  isValid,
  parse,
  parseISO,
  startOfDay,
} from "date-fns";

import OrderFilters from "./components/OrderFilters";
import OrdersTable from "./components/OrderTable";
import CreateOrderDialog from "./components/CreateOrderDialog";

import useOrder from "./hooks/useOrder";
import { INITIAL_ORDER_FILTERS } from "./constants/OrderConstants";

const parseOrderDate = (value) => {
  if (!value) return null;

  if (value instanceof Date) {
    return isValid(value) ? value : null;
  }

  const raw = String(value).trim();

  for (const pattern of ["dd-MM-yyyy", "dd/MM/yyyy", "yyyy-MM-dd"]) {
    const parsed = parse(raw, pattern, new Date());

    if (isValid(parsed)) {
      return parsed;
    }
  }

  const isoDate = parseISO(raw);

  return isValid(isoDate) ? isoDate : null;
};

const Orders = () => {
  const {
    orders,
    loading,
    error,
    createOrder,
  } = useOrder();

  const [filters, setFilters] = useState({
    ...INITIAL_ORDER_FILTERS,
  });

  const [appliedFilters, setAppliedFilters] = useState({
    ...INITIAL_ORDER_FILTERS,
  });

  const [createDialogOpen, setCreateDialogOpen] = useState(false);

  // Filter dropdown options
  const filterOptions = useMemo(
    () => ({
      patientNames: [
        ...new Set(
          (orders || [])
            .map((order) => order.patientName)
            .filter(Boolean)
        ),
      ],
      lensTypes: [
        ...new Set(
          (orders || [])
            .map((order) => order.lensType)
            .filter(Boolean)
        ),
      ],
    }),
    [orders]
  );

  // Handle filter changes
  const handleFilterChange = (field, value) => {
    setFilters((previous) => ({
      ...previous,
      [field]:
        value ??
        (field === "fromDate" || field === "toDate" ? null : ""),
    }));
  };

  // Apply filters
  const handleSearch = () => {
    if (
      filters.fromDate &&
      filters.toDate &&
      startOfDay(filters.fromDate) > startOfDay(filters.toDate)
    ) {
      return;
    }

    setAppliedFilters({ ...filters });
  };

  // Clear filters
  const handleClear = () => {
    setFilters({ ...INITIAL_ORDER_FILTERS });
    setAppliedFilters({ ...INITIAL_ORDER_FILTERS });
  };

  // Create order
  const handleCreateOrder = async (payload) => {
    await createOrder(payload);
  };

  const hasActiveFilters = Object.values(filters).some(
    (value) => value !== null && value !== ""
  );

  const hasAppliedFilters = Object.values(appliedFilters).some(
    (value) => value !== null && value !== ""
  );

  // Filter orders
  const filteredOrders = useMemo(
    () =>
      (orders || []).filter((order) => {
        const patientName = (order.patientName || "").toLowerCase();
        const lensType = (order.lensType || "").toLowerCase();
        const orderDate = parseOrderDate(order.orderDate);

        const patientMatches = patientName.includes(
          (appliedFilters.patientName || "").toLowerCase()
        );

        const lensMatches = lensType.includes(
          (appliedFilters.lensType || "").toLowerCase()
        );

        const fromDateMatches =
          !appliedFilters.fromDate ||
          (orderDate &&
            orderDate >= startOfDay(appliedFilters.fromDate));

        const toDateMatches =
          !appliedFilters.toDate ||
          (orderDate &&
            orderDate <= endOfDay(appliedFilters.toDate));

        return (
          patientMatches &&
          lensMatches &&
          fromDateMatches &&
          toDateMatches
        );
      }),
    [orders, appliedFilters]
  );

  if (loading && orders.length === 0) {
    return <Box sx={{ p: 5 }}>Loading orders...</Box>;
  }

  if (error) {
    return (
      <Box sx={{ p: 5 }}>
        <Typography color="error">
          Unable to load orders. {error}
        </Typography>
      </Box>
    );
  }

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 3,
          p: { xs: 2, sm: 3, md: 5 },
        }}
      >
        {/* Filters and Create Order button */}
        <OrderFilters
          filters={filters}
          filterOptions={filterOptions}
          onFilterChange={handleFilterChange}
          onSearch={handleSearch}
          onClear={handleClear}
          onCreateOrder={() => setCreateDialogOpen(true)}
          hasActiveFilters={hasActiveFilters}
          hasAppliedFilters={hasAppliedFilters}
        />

        {/* Order count */}
        <Typography variant="body2">
          Showing {filteredOrders.length} of {orders.length} orders
        </Typography>

        {/* Orders table */}
        <OrdersTable orders={filteredOrders} />

        {/* Create Order dialog */}
        <CreateOrderDialog
          open={createDialogOpen}
          onClose={() => setCreateDialogOpen(false)}
          onCreate={handleCreateOrder}
          patientOptions={filterOptions.patientNames}
        />
      </Box>
    </LocalizationProvider>
  );
};

export default Orders;
