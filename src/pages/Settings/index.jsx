import React from "react";
import HeaderSettings from "components/HeaderSettings";
import PriceConfig from "components/PriceConfig";
import {
  getSettings,
  updateSettings,
} from "components/services/api/settingRooms";

const Settings = () => {
  const [listSettings, setListSettings] = React.useState({
    electricityPrice: "",
    waterPrice: "",
    internetFee: "",
    cleaningFee: "",
  });

  const fetchSettings = async () => {
    try {
      const data = await getSettings();
      setListSettings(data);
    } catch (error) {
      console.log(error);
    }
  };

  React.useEffect(() => {
    fetchSettings();
  }, []);

  const handleUpdateSettings = async () => {
    try {
      await updateSettings(listSettings);
      fetchSettings();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="space-y-6">
      <HeaderSettings />
      <PriceConfig
        listSettings={listSettings}
        setListSettings={setListSettings}
        handleUpdateSettings={handleUpdateSettings}
      />
    </div>
  );
};

export default Settings;
