import React from "react";
import { Zap, Droplets, Wifi, Sparkles } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const PriceConfig = ({
  listSettings,
  setListSettings,
  handleUpdateSettings,
}) => {
  const handleChange = (key, value) => {
    setListSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <Card className="max-w-xl mx-auto border shadow-sm">
      <CardHeader>
        <CardTitle>Pricing Configuration</CardTitle>
        <CardDescription>
          Set the pricing for utilities and services
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Electricity */}
        <div>
          <Label className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-yellow-500" />
            Electricity Price (₫/kWh)
          </Label>
          <Input
            type="number"
            value={listSettings.electricityPrice}
            // electricityPrice:"2222" convert number
            onChange={(e) =>
              handleChange("electricityPrice", Number(e.target.value))
            }
          />
        </div>

        {/* Water */}
        <div>
          <Label className="flex items-center gap-2">
            <Droplets className="w-4 h-4 text-blue-500" />
            Water Price (₫/m³)
          </Label>
          <Input
            type="number"
            value={listSettings.waterPrice}
            onChange={(e) => handleChange("waterPrice", e.target.value)}
          />
        </div>

        {/* Internet */}
        <div>
          <Label className="flex items-center gap-2">
            <Wifi className="w-4 h-4 text-purple-500" />
            Internet Fee (₫/month)
          </Label>
          <Input
            type="number"
            value={listSettings.internetFee}
            onChange={(e) => handleChange("internetFee", e.target.value)}
          />
        </div>

        {/* Cleaning */}
        <div>
          <Label className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-green-500" />
            Cleaning Fee (₫/month)
          </Label>
          <Input
            type="number"
            value={listSettings.cleaningFee}
            onChange={(e) => handleChange("cleaningFee", e.target.value)}
          />
        </div>

        <Button onClick={handleUpdateSettings} className="w-full">
          Save Settings
        </Button>
      </CardContent>
    </Card>
  );
};

export default PriceConfig;
