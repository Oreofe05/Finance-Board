import {
    LayoutDashboard,
    BarChart3,
    CreditCard,
    Settings,
} from "lucide-react";

const navigation = [
    {
        id:1,
        title:"Dashboard",
        icon:LayoutDashboard,
        path:"/"
    },
    {
        id:2,
        title:"Analytics",
        icon:BarChart3,
        path:"/analytics"
    },
    {
        id:3,
        title:"Transactions",
        icon:CreditCard,
        path:"/transactions"
    },
    {
        id:4,
        title:"Settings",
        icon:Settings,
        path:"/settings"
    }
];

export default navigation;