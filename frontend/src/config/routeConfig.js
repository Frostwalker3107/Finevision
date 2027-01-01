import { lazy } from "react";

import { People, Assessment, Settings } from "@mui/icons-material";
import { LuGlasses } from "react-icons/lu";

export const ROUTE_CONFIG = {
  home: {
    id: "home",
    path: "/",
    title: "Home",
    icon: People,
    component: lazy(() => import("../pages/home/Home")),
    showInNavigation: false,
    showInHeader: true,
  },

  patients: {
    id: "patients",
    path: "/patients",
    title: "Patients",
    icon: People,
    component: lazy(() => import("../pages/patient/Patients")),
    showInNavigation: true,
    showInHeader: true,
  },

  addPatients: {
    id: "addPatients",
    path: "/patients/add",
    title: "addPatients",
    icon: People,
    component: lazy(() => import("../pages/AddPatient/AddPatientPage")),
    showInNavigation: false,
    showInHeader: false,
  },

  singlePatient: {
    id: "singlePatient",
    path: "/patients/:srNo/:section",
    title: "Patient Details",
    icon: People,
    component: lazy(() => import("../pages/singlePatient/SinglePatient")),
    showInNavigation: false,
    showInHeader: true,
  },

  reports: {
    id: "reports",
    path: "/reports",
    title: "Reports",
    icon: Assessment,
    component: lazy(() => import("../pages/report/Reports")),
    showInNavigation: true,
    showInHeader: true,
  },

  orders: {
    id: "orders",
    path: "/orders",
    title: "Orders",
    icon: LuGlasses,
    component: lazy(() => import("../pages/order/Orders")),
    showInNavigation: true,
    showInHeader: true,
  },

  singleOrder: {
    id: "singleOrder",
    path: "/orders/:srNo",
    title: "Order Details",
    icon: LuGlasses,
    component: lazy(() => import("../pages/singleOrder/SingleOrder")),
    showInNavigation: false,
    showInHeader: true,
  },

  settings: {
    id: "settings",
    path: "/settings",
    title: "Settings",
    icon: Settings,
    component: lazy(() => import("../pages/Settings/SettingsPage")),
    showInNavigation: true,
    showInHeader: true,
  },
};
