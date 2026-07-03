import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface DashboardMetrics {
  totalOrders: number;
  totalRevenue: number;
  avgOrderValue: number;
  pendingOrders: number;
  deliveredToday: number;
  salesTarget: number;
  salesAchieved: number;
  outstandingBalance: number;
}

export interface SalesRep {
  id: string;
  name: string;
  sales: number;
  target: number;
  orders: number;
}

interface DashboardState {
  metrics: DashboardMetrics;
  topSalesReps: SalesRep[];
  loading: boolean;
  error: string | null;
}

const initialState: DashboardState = {
  metrics: {
    totalOrders: 0,
    totalRevenue: 0,
    avgOrderValue: 0,
    pendingOrders: 0,
    deliveredToday: 0,
    salesTarget: 0,
    salesAchieved: 0,
    outstandingBalance: 0,
  },
  topSalesReps: [],
  loading: false,
  error: null,
};

export const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setDashboardData: (state, action: PayloadAction<{ metrics: DashboardMetrics; topSalesReps: SalesRep[] }>) => {
      state.metrics = action.payload.metrics;
      state.topSalesReps = action.payload.topSalesReps;
      state.loading = false;
      state.error = null;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const { setLoading, setDashboardData, setError } = dashboardSlice.actions;
export default dashboardSlice.reducer;
