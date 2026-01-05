import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const menuData = {
  coffee: {
    en: "Coffee",
    ku: "قهوە",
    ar: "قهوة",
    items: [
      { name: { en: "Espresso", ku: "ئێسپریسۆ", ar: "إسبريسو" }, price: "$2.50" },
      { name: { en: "Americano", ku: "ئامێریکانۆ", ar: "أمريكانو" }, price: "$3.00" },
      { name: { en: "Cappuccino", ku: "کاپوچینۆ", ar: "كابتشينو" }, price: "$3.50" }
    ]
  },
  cold: {
    en: "Cold Drinks",
    ku: "خواردنەوەی سارد",
    ar: "مشروبات باردة",
    items: [
      { name: { en: "Iced Latte", ku: "لاتێی سارد", ar: "لاتيه مثلج" }, price: "$4.00" },
      { name: { en: "Cold Brew", ku: "کۆڵد برو", ar: "كولد برو" }, price: "$4.50" }
    ]
  },
  dessert: {
    en: "Desserts",
    ku: "شیرینی",
    ar: "حلويات",
    items: [
      { name: { en: "Cheesecake", ku: "چیزکێک", ar: "تشيزكيك" }, price: "$4.00" }
    ]
  }
};

export default function CoffeeMenu() {
  const [lang, setLang] = useState("en");

  return (
    <div className="min-h-screen bg-neutral-50 p-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-4">Coffee Shop Menu</h1>
        <div className="flex justify-center gap-2 mb-6">
          <Button onClick={() => setLang("en")}>EN</Button>
          <Button onClick={() => setLang("ku")}>KU</Button>
          <Button onClick={() => setLang("ar")}>AR</Button>
        </div>

        {Object.values(menuData).map((section, i) => (
          <Card key={i} className="mb-4">
            <CardContent className="p-4">
              <h2 className="text-xl font-semibold mb-2">{section[lang]}</h2>
              {section.items.map((item, idx) => (
                <div key={idx} className="flex justify-between border-b py-2">
                  <span>{item.name[lang]}</span>
                  <span className="font-medium">{item.price}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}

        <p className="text-center text-sm text-neutral-500 mt-6">Scan QR code to view menu</p>
      </div>
    </div>
  );
}
