import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Minus, Trash2, Recycle, Wine, FileText, QrCode, Camera } from "lucide-react";
import { useState } from "react";

interface WasteCategory {
  id: string;
  name: string;
  icon: React.ReactNode;
  amount: number;
  points: number;
  color: string;
}

export const WasteTracker = () => {
  const [categories, setCategories] = useState<WasteCategory[]>([
    { id: "plastic", name: "Plastik", icon: <Recycle className="w-6 h-6" />, amount: 0, points: 10, color: "bg-blue-500" },
    { id: "paper", name: "Papier", icon: <FileText className="w-6 h-6" />, amount: 0, points: 5, color: "bg-amber-500" },
    { id: "glass", name: "Glas", icon: <Wine className="w-6 h-6" />, amount: 0, points: 8, color: "bg-green-600" },
    { id: "organic", name: "Biomüll", icon: <Trash2 className="w-6 h-6" />, amount: 0, points: 3, color: "bg-emerald-600" },
  ]);

  const updateAmount = (id: string, delta: number) => {
    setCategories(cats =>
      cats.map(cat =>
        cat.id === id ? { ...cat, amount: Math.max(0, cat.amount + delta) } : cat
      )
    );
  };

  const totalPoints = categories.reduce((sum, cat) => sum + cat.amount * cat.points, 0);

  return (
    <div className="space-y-6">
      <Card className="p-6 bg-primary/5 border-primary/20">
        <div className="flex items-start gap-4">
          <div className="flex gap-3">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <QrCode className="w-6 h-6 text-primary" />
            </div>
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Camera className="w-6 h-6 text-primary" />
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-2">So funktioniert's</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              <strong>1. QR-Code scannen:</strong> Scannen Sie den QR-Code am Recycling-Container<br />
              <strong>2. Foto machen:</strong> Machen Sie ein Foto Ihres recycelten Mülls<br />
              <strong>3. Punkte sammeln:</strong> Erhalten Sie automatisch Punkte basierend auf der Menge und Art des Mülls
            </p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {categories.map(category => (
          <Card key={category.id} className="p-6 hover:shadow-lg transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-lg ${category.color} text-white`}>
                {category.icon}
              </div>
              <span className="text-sm font-medium text-muted-foreground">
                {category.points} Punkte/kg
              </span>
            </div>
            <h3 className="font-semibold text-lg mb-2">{category.name}</h3>
            <div className="flex items-center justify-between mb-3">
              <span className="text-2xl font-bold text-primary">{category.amount} kg</span>
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => updateAmount(category.id, -1)}
                className="flex-1"
              >
                <Minus className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                onClick={() => updateAmount(category.id, 1)}
                className="flex-1 bg-primary hover:bg-primary/90"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-6 bg-gradient-to-r from-primary to-accent text-primary-foreground">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm opacity-90 mb-1">Gesamtpunkte</p>
            <p className="text-4xl font-bold">{totalPoints}</p>
          </div>
          <div className="text-right">
            <p className="text-sm opacity-90 mb-1">Gesamt recycelt</p>
            <p className="text-2xl font-semibold">
              {categories.reduce((sum, cat) => sum + cat.amount, 0)} kg
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};
