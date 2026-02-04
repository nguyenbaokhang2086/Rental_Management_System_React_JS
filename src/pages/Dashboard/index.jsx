import React from "react";
import HeaderDashboard from "components/HeaderDashboard";
import StatsOverview from "components/StatsOverview";
import { getBills } from "components/services/api/apiBill";
import { getRooms } from "components/services/api/roomsService";
import { getTenants } from "components/services/api/apiTenants";

const Dashboard = () => {
  // tao state de quan ly total tenants, total rooms, total bills, unpaid bills
  const [stats, setStats] = React.useState({
    totalTenants: 0,
    totalRooms: 0,
    totalBills: 0,
    unpaidBills: 0,
  });

  // tao function de call api get tenants, get bills, get rooms
  const fetchData = async () => {
    try {
      const tenants = await getTenants();
      const bills = await getBills();
      const rooms = await getRooms();
      console.log("🚀 ~ fetchData ~ tenants:", tenants);
      console.log("🚀 ~ fetchData ~ bills:", bills);
      console.log("🚀 ~ fetchData ~ rooms:", rooms);
      setStats({
        totalTenants: tenants.data.length,
        totalRooms: rooms.data.length,
        // totalBills: bills.data.length,
        //totalBills => được tính = tổng bills.data.total
        totalBills: bills.data.reduce((total, bill) => total + bill.total, 0),
        unpaidBills: bills.data.filter((bill) => bill.status === "unpaid")
          .length,
      });
    } catch (error) {
      console.log(error);
    }
  };
  React.useEffect(() => {
    fetchData();
  }, []);
  return (
    <div className="p-4 lg:p-8">
      <HeaderDashboard />
      <StatsOverview stats={stats} />
    </div>
  );
};
export default Dashboard;
