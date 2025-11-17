import React from 'react';

const Rules: React.FC = () => {
  return (
    <div className="bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-lg h-full">
      <h2 className="text-2xl font-bold mb-4 border-b pb-2">Kekw 公會活動｜誰是靠賽幫幫主？</h2>
      <div className="space-y-4 text-gray-700">
        <div>
          <span className="font-semibold text-indigo-600">報名費:</span> 50顆心跳糖
        </div>
        
        <div>
          <h3 className="text-lg font-semibold mb-2 text-indigo-700">📜 活動規則</h3>
          <ul className="list-disc list-inside space-y-2 pl-2">
            <li>採用 一對一 PK 形式。</li>
            <li>所有比賽起點皆為 Ch12 天空之城 B2（二樓地下）。</li>
            <li>
              兩位參賽者將使用：
              <ul className="list-disc list-inside pl-6 mt-2 space-y-1">
                <li><span className="font-semibold">10% 卷軸:</span> 成功 → 往上一層, 失敗 → 原地不動</li>
                <li><span className="font-semibold">30% 詛咒卷軸 (僅能從 B1 開始使用):</span> 成功 → 往上一層, 失敗（摧毀裝備）→ 回到下一層</li>
              </ul>
            </li>
            <li>每一層的進退，完全取決於你的運氣與膽量！</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2 text-indigo-700">🏆 賽制（16 強淘汰賽）</h3>
          <p className="mb-2">參賽者共 16 人，兩兩對決，依序進入：</p>
          <ul className="space-y-1 pl-2">
            <li>🔹 <span className="font-semibold">預賽（16→8）:</span> 範圍：B2 → 1樓</li>
            <li>🔹 <span className="font-semibold">八強賽（8→4）:</span> 範圍：B2 → 5樓</li>
            <li>🔹 <span className="font-semibold">四強賽（4→2）:</span> 範圍：B2 → 10樓</li>
            <li>🔹 <span className="font-semibold">決賽（冠軍賽、季軍賽）:</span> 範圍：B2 → 20樓</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2 text-indigo-700">🔍 附註（重要）</h3>
          <ul className="list-disc list-inside space-y-2 pl-2">
            <li>所有參賽者需 <span className="font-bold text-red-600">全程開啟直播畫面</span>（螢幕分享即可）。</li>
            <li>副會長全程陪同並擔任裁判。</li>
            <li>副會長認可卷軸「成功」後，才能繼續往上爬。</li>
            <li>參賽角色必須 <span className="font-bold">抵達指定樓層後</span> 才能繼續衝下一張卷軸。</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Rules;