import React, { useState } from "react";
import axios from "axios";
import "./App.css";
import PoemCard from "./components/poemCard";

function App() {
  const [formData, setFormData] = useState({ item: "", emotion: "", time: "", lang: "en" });
  const [poemData, setPoemData] = useState(null);

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    const res = await axios.post("http://localhost:5001/generate", formData, 
      {
    headers: {
      "Content-Type": "application/json",
    }
  }
    )
    ;
    setPoemData(res.data);
  };

  const toggleLang = () => {
    setFormData(prev => ({ ...prev, lang: prev.lang === "en" ? "zh" : "en" }));
    setPoemData(null); // 重置上次结果
  };

  const labels = {
    zh: {
      title: "每日咏物诗",
      object: "物品",
      emotion: "情感",
      time: "时间",
      generate: "生成诗句",
      save: "保存卡片",
    },
    en: {
      title: "Daily Poems for Small Things",
      object: "Object",
      emotion: "Emotion",
      time: "Time of Day",
      generate: "Generate Poem",
      save: "Save Card",
    },
  };

  const lang = formData.lang;
  const t = labels[lang];

 return (
    <div className="min-h-screen bg-white text-gray-800 flex flex-col items-center p-6 font-sans">
      <h1 className="text-3xl font-bold mb-6">{t.title}</h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 w-full max-w-3xl">
        {["item", "emotion", "time"].map(field => (
          <div key={field} className="flex flex-col">
            <label className="mb-1 text-sm font-medium">{t[field]}</label>
            <input
              type="text"
              name={field}
              value={formData[field]}
              onChange={handleChange}
              className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>
        ))}
        <input type="hidden" name="lang" value={formData.lang} />
        <button
          type="submit"
          className="col-span-full bg-blue-600 text-white rounded py-2 px-4 hover:bg-blue-700 transition"
        >
          {t.generate}
        </button>
      </form>

      {poemData && (
        <PoemCard
          poem={poemData.poem}
          item={poemData.item}
          emotion={poemData.emotion}
          time={poemData.time}
          date={poemData.date}
          styleClass={poemData.style_class}
        />
      )}

      <div className="text-sm text-gray-600 mb-4">
        <button onClick={toggleLang} className="text-blue-500 underline">
          {lang === "zh" ? "Switch to English" : "切换到中文"}
        </button>
      </div>
    </div>
  );
};

export default App;
