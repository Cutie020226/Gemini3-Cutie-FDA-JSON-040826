import { PainterStyle } from "./types";

export const PAINTER_STYLES: PainterStyle[] = [
  {
    id: 'van-gogh',
    name: 'Van Gogh',
    primary: '#1e3a8a', // Deep blue
    secondary: '#fbbf24', // Yellow
    accent: '#065f46', // Cypress green
    background: '#fef3c7',
    fontSans: 'Inter',
    fontSerif: 'Georgia',
    cssVars: {
      '--primary': '#1e3a8a',
      '--secondary': '#fbbf24',
      '--accent': '#065f46',
      '--bg-gradient': 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)',
    }
  },
  {
    id: 'monet',
    name: 'Monet',
    primary: '#93c5fd', // Soft blue
    secondary: '#f9a8d4', // Soft pink
    accent: '#86efac', // Soft green
    background: '#f0f9ff',
    fontSans: 'Inter',
    fontSerif: 'Libre Baskerville',
    cssVars: {
      '--primary': '#93c5fd',
      '--secondary': '#f9a8d4',
      '--accent': '#86efac',
      '--bg-gradient': 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
    }
  },
  {
    id: 'picasso',
    name: 'Picasso',
    primary: '#b91c1c', // Bold red
    secondary: '#1d4ed8', // Bold blue
    accent: '#f59e0b', // Bold yellow
    background: '#f3f4f6',
    fontSans: 'Space Grotesk',
    fontSerif: 'Georgia',
    cssVars: {
      '--primary': '#b91c1c',
      '--secondary': '#1d4ed8',
      '--accent': '#f59e0b',
      '--bg-gradient': 'linear-gradient(45deg, #b91c1c 0%, #1d4ed8 100%)',
    }
  },
  {
    id: 'dali',
    name: 'Dalí',
    primary: '#78350f', // Desert brown
    secondary: '#0ea5e9', // Sky blue
    accent: '#fcd34d', // Gold
    background: '#fffbeb',
    fontSans: 'Inter',
    fontSerif: 'Playfair Display',
    cssVars: {
      '--primary': '#78350f',
      '--secondary': '#0ea5e9',
      '--accent': '#fcd34d',
      '--bg-gradient': 'linear-gradient(180deg, #fffbeb 0%, #fef3c7 100%)',
    }
  },
  {
    id: 'kandinsky',
    name: 'Kandinsky',
    primary: '#000000',
    secondary: '#ef4444',
    accent: '#3b82f6',
    background: '#ffffff',
    fontSans: 'Outfit',
    fontSerif: 'Georgia',
    cssVars: {
      '--primary': '#000000',
      '--secondary': '#ef4444',
      '--accent': '#3b82f6',
      '--bg-gradient': 'radial-gradient(circle, #ef4444 0%, #3b82f6 100%)',
    }
  },
  {
    id: 'mondrian',
    name: 'Mondrian',
    primary: '#ff0000',
    secondary: '#0000ff',
    accent: '#ffff00',
    background: '#ffffff',
    fontSans: 'Inter',
    fontSerif: 'Helvetica',
    cssVars: {
      '--primary': '#ff0000',
      '--secondary': '#0000ff',
      '--accent': '#ffff00',
      '--bg-gradient': 'linear-gradient(to right, #ff0000 33%, #0000ff 33% 66%, #ffff00 66%)',
    }
  },
  {
    id: 'warhol',
    name: 'Warhol',
    primary: '#ec4899', // Pink
    secondary: '#06b6d4', // Cyan
    accent: '#a855f7', // Purple
    background: '#fdf2f8',
    fontSans: 'Inter',
    fontSerif: 'Impact',
    cssVars: {
      '--primary': '#ec4899',
      '--secondary': '#06b6d4',
      '--accent': '#a855f7',
      '--bg-gradient': 'linear-gradient(135deg, #ec4899 0%, #06b6d4 100%)',
    }
  },
  {
    id: 'basquiat',
    name: 'Basquiat',
    primary: '#000000',
    secondary: '#facc15', // Crown yellow
    accent: '#dc2626', // Red
    background: '#e5e7eb',
    fontSans: 'JetBrains Mono',
    fontSerif: 'Georgia',
    cssVars: {
      '--primary': '#000000',
      '--secondary': '#facc15',
      '--accent': '#dc2626',
      '--bg-gradient': 'linear-gradient(135deg, #000000 0%, #374151 100%)',
    }
  },
  {
    id: 'hokusai',
    name: 'Hokusai',
    primary: '#1e40af', // Prussian blue
    secondary: '#ffffff',
    accent: '#9ca3af',
    background: '#f3f4f6',
    fontSans: 'Inter',
    fontSerif: 'Noto Serif JP',
    cssVars: {
      '--primary': '#1e40af',
      '--secondary': '#ffffff',
      '--accent': '#9ca3af',
      '--bg-gradient': 'linear-gradient(to bottom, #1e40af 0%, #ffffff 100%)',
    }
  },
  {
    id: 'klimt',
    name: 'Klimt',
    primary: '#854d0e', // Gold/Bronze
    secondary: '#000000',
    accent: '#ca8a04',
    background: '#fefce8',
    fontSans: 'Inter',
    fontSerif: 'Cormorant Garamond',
    cssVars: {
      '--primary': '#854d0e',
      '--secondary': '#000000',
      '--accent': '#ca8a04',
      '--bg-gradient': 'linear-gradient(135deg, #ca8a04 0%, #854d0e 100%)',
    }
  },
  {
    id: 'kahlo',
    name: 'Kahlo',
    primary: '#047857', // Jungle green
    secondary: '#be123c', // Flower red
    accent: '#f59e0b', // Sun yellow
    background: '#ecfdf5',
    fontSans: 'Inter',
    fontSerif: 'Libre Baskerville',
    cssVars: {
      '--primary': '#047857',
      '--secondary': '#be123c',
      '--accent': '#f59e0b',
      '--bg-gradient': 'linear-gradient(135deg, #047857 0%, #be123c 100%)',
    }
  },
  {
    id: 'matisse',
    name: 'Matisse',
    primary: '#2563eb', // Blue cutouts
    secondary: '#ea580c', // Orange
    accent: '#16a34a', // Green
    background: '#ffffff',
    fontSans: 'Outfit',
    fontSerif: 'Georgia',
    cssVars: {
      '--primary': '#2563eb',
      '--secondary': '#ea580c',
      '--accent': '#16a34a',
      '--bg-gradient': 'linear-gradient(135deg, #2563eb 0%, #ea580c 100%)',
    }
  },
  {
    id: 'rembrandt',
    name: 'Rembrandt',
    primary: '#451a03', // Dark brown
    secondary: '#92400e', // Amber
    accent: '#fef3c7', // Light highlight
    background: '#1c1917',
    fontSans: 'Inter',
    fontSerif: 'Playfair Display',
    cssVars: {
      '--primary': '#451a03',
      '--secondary': '#92400e',
      '--accent': '#fef3c7',
      '--bg-gradient': 'radial-gradient(circle at 30% 30%, #92400e 0%, #1c1917 100%)',
    }
  },
  {
    id: 'vermeer',
    name: 'Vermeer',
    primary: '#1d4ed8', // Ultramarine
    secondary: '#eab308', // Yellow
    accent: '#ffffff',
    background: '#f8fafc',
    fontSans: 'Inter',
    fontSerif: 'Cormorant Garamond',
    cssVars: {
      '--primary': '#1d4ed8',
      '--secondary': '#eab308',
      '--accent': '#ffffff',
      '--bg-gradient': 'linear-gradient(135deg, #1d4ed8 0%, #eab308 100%)',
    }
  },
  {
    id: 'okeeffe',
    name: "O'Keeffe",
    primary: '#f43f5e', // Petal pink/red
    secondary: '#6366f1', // Sky blue
    accent: '#ffffff',
    background: '#fff1f2',
    fontSans: 'Inter',
    fontSerif: 'Playfair Display',
    cssVars: {
      '--primary': '#f43f5e',
      '--secondary': '#6366f1',
      '--accent': '#ffffff',
      '--bg-gradient': 'linear-gradient(135deg, #f43f5e 0%, #6366f1 100%)',
    }
  },
  {
    id: 'banksy',
    name: 'Banksy',
    primary: '#000000',
    secondary: '#ef4444', // Red balloon
    accent: '#ffffff',
    background: '#d1d5db',
    fontSans: 'Inter',
    fontSerif: 'Impact',
    cssVars: {
      '--primary': '#000000',
      '--secondary': '#ef4444',
      '--accent': '#ffffff',
      '--bg-gradient': 'linear-gradient(to bottom, #d1d5db 0%, #9ca3af 100%)',
    }
  },
  {
    id: 'kusama',
    name: 'Kusama',
    primary: '#facc15', // Yellow
    secondary: '#000000', // Black dots
    accent: '#000000',
    background: '#facc15',
    fontSans: 'Outfit',
    fontSerif: 'Georgia',
    cssVars: {
      '--primary': '#facc15',
      '--secondary': '#000000',
      '--accent': '#000000',
      '--bg-gradient': 'radial-gradient(circle, #000000 10%, transparent 11%)',
    }
  },
  {
    id: 'rothko',
    name: 'Rothko',
    primary: '#991b1b', // Red block
    secondary: '#1e3a8a', // Blue block
    accent: '#000000',
    background: '#450a0a',
    fontSans: 'Inter',
    fontSerif: 'Georgia',
    cssVars: {
      '--primary': '#991b1b',
      '--secondary': '#1e3a8a',
      '--accent': '#000000',
      '--bg-gradient': 'linear-gradient(to bottom, #991b1b 50%, #1e3a8a 50%)',
    }
  },
  {
    id: 'lichtenstein',
    name: 'Lichtenstein',
    primary: '#ef4444',
    secondary: '#3b82f6',
    accent: '#facc15',
    background: '#ffffff',
    fontSans: 'Impact',
    fontSerif: 'Georgia',
    cssVars: {
      '--primary': '#ef4444',
      '--secondary': '#3b82f6',
      '--accent': '#facc15',
      '--bg-gradient': 'radial-gradient(circle, #000000 1px, transparent 1px)',
    }
  },
  {
    id: 'da-vinci',
    name: 'Da Vinci',
    primary: '#44403c', // Sepia
    secondary: '#78716c',
    accent: '#d6d3d1',
    background: '#e7e5e4',
    fontSans: 'Inter',
    fontSerif: 'Cormorant Garamond',
    cssVars: {
      '--primary': '#44403c',
      '--secondary': '#78716c',
      '--accent': '#d6d3d1',
      '--bg-gradient': 'linear-gradient(135deg, #e7e5e4 0%, #d6d3d1 100%)',
    }
  }
];

export const MODELS = [
  { id: 'gemini-3-flash-preview', name: 'Gemini 3 Flash' },
  { id: 'gemini-3.1-pro-preview', name: 'Gemini 3.1 Pro' },
  { id: 'gpt-4o-mini', name: 'GPT-4o Mini (Simulated)' },
  { id: 'claude-3.5-sonnet', name: 'Claude 3.5 Sonnet (Simulated)' },
  { id: 'grok-4-fast-reasoning', name: 'Grok 4 Fast (Simulated)' }
];

export const DEFAULT_REPORT_TEMPLATE = `美商通用電氣醫療系統公司（GE HealthCare）旗下之航衛通用電氣醫療系統有限公司（GE Hualun Medical Systems Co., Ltd.）於2024年9月6日提交了關於其最新數位放射影像系統 Definium Pace Select ET 的 510(k) 上市前通知摘要。本報告將根據美國聯邦法規 21 CFR 807.92 之規定，針對該項申請提供全面且詳盡的技術與合規性分析。

第一部分：法規背景與提交基本資訊

根據美國食品藥物管理局（FDA）的監管要求，所有計畫進入美國市場的第二類（Class II）醫療器材均須證明其與已獲准上市之對照器材（Predicate Device）在安全性與有效性上具有實質等同性（Substantial Equivalence）。Definium Pace Select ET 是一款固定式數位放射影像系統，歸類於 21 CFR 892.1680 法規項下，其產品代碼為 KPR，次要代碼為 MQB。

該申請採用的是特殊 510(k)（Special 510(k)）途徑。這意味著該設備是對製造商自身已獲准產品的修改，且其技術變更不涉及預期用途的重大改變，也不涉及其基本科學技術的根本性變更。此次修改的核心在於將原有的手動操作組件升級為電動化控制，並整合了已在參考設備中驗證過的影像拼接與相機輔助工作流技術。

表格一：設備識別資訊摘要表

項目：詳細內容
申請日期：2024年9月6日
申請者名稱：航衛通用電氣醫療系統有限公司（GE Hualun Medical Systems Co., Ltd.）
申請者地址：中國北京市經濟技術開發區永昌北路1號
器材貿易名稱：Definium Pace Select ET
通用名稱：數位放射影像系統（Digital Radiographic System）
法規名稱：固定式 X 射線系統（Stationary X-Ray System）
分類：第二類（Class II）
主要產品代碼：KPR
次要產品代碼：MQB
對照器材：Definium Pace Select (K231892)
參考器材：Discovery XR656 HD (K191699)

第二部分：設備描述與系統組成

Definium Pace Select ET 放射影像系統被設計為一種模組化系統，旨在滿足現代臨床環境中高效、精準的放射造影需求。該系統由多個關鍵子系統組成，這些子系統協同工作以產生、處理並管理診斷級別的 X 射線影像。

該系統的核心包括一個兩軸電動管架（Motorized Tube Stand），其上集成了 X 射線管與自動準直儀（Auto Collimator）。管架安裝在升降式檢查台（Elevating Table）上。此外，系統還配備了一個電動牆架（Motorized Wall Stand），用於進行站立位攝影。高壓發生器（High Voltage Generator）安裝在專門的機櫃中，為 X 射線管提供穩定的電力輸出。

在影像獲取端，該系統利用無線存取點連接無線平板探測器（Wireless Detectors）。操作者透過獲取工作站進行控制，工作站包含高解析度顯示器與帶有手動開關的控制盒。生成的診斷影像可透過 DICOM 網絡進行傳輸，以便在 PACS 系統中進行存儲、審閱與打印。

第三部分：技術創新與變更分析

相較於其對照器材 Definium Pace Select (K231892)，ET 版本引入了多項顯著的硬體與軟體改進。

首先是電動化的全面導入。原有的手動管架在 ET 版本中變更為垂直方向與管組轉角均可由馬達驅動的自動化系統。這不僅減少了放射技師的體力負擔，還顯著提升了定位的重複性與準確度。系統現在具備自動追蹤（Auto-tracking）功能，使管架能與牆架在垂直位移上保持同步，這對於快速完成臨床工作流至關重要。

其次，Definium Pace Select ET 整合了深度相機工作流（Camera Workflow）。這是一項利用計算機視覺技術輔助臨床操作的功能。深度相機安裝於管架附近，能提供實時視訊流給操作者，並根據患者的實際體厚提供曝光參數建議。此外，該功能還能在顯示屏上疊加探測器與電離室的邊界輪廓，幫助技師精確調整照射野（FOV）。

表格二：主設備與對照器材之預期用途對比表

項目：Definium Pace Select (K231892) ：Definium Pace Select ET (本申請案)
預期用途：通用型數位放射影像系統：通用型數位放射影像系統
適用部位：頭部、脊柱、胸部、腹部、四肢等各部位：頭部、脊柱、胸部、腹部、四肢等各部位
患者人群：所有年齡層：所有年齡層
臨床體位：坐位、立位、俯臥或仰臥位：坐位、立位、俯臥 or 仰臥位
影像拼接功能：無：具備（可選購，用於全脊柱或全腿拼接）
乳房攝影禁忌：禁止用於乳房攝影：禁止用於乳房攝影
實質等同性結論：基準：等同

第四部分：實質等同性之詳細規格對比

為了建立實質等同性，GE 針對系統的物理性能與技術規格進行了逐項對比。數據顯示，雖然部分組件更換了供應商或升級了驅動方式，但其核心放射學性能保持一致。

表格三：核心技術參數對比分析表

技術規格：對照器材 (K231892)：主設備 (Definium Pace Select ET)：討論差異
軟體架構：Atlas 分佈式架構：Atlas 分佈式架構：完全一致
X 射線管：Kailong KL H1080Y (300kHU)：Kailong KL H1080Y (300kHU)：完全一致
高壓發生器：Jedi 80 RD 1T (50-80kW)：PSG-HR80S5 (50-80kW)：功能等效，僅供應商不同
探測器型號：IRAY 17x17 吋無線：IRAY 17x17 吋無線：完全一致
劑量測量方式：物理 DAP 測量計：軟體演算法計算 (DAP Calculation)：簡化硬體，透過軟體驗證確保準確
準直儀：手動準直儀：西門子 LED 自動準直儀：提升自動化程度與定位精準度
工作台負重：220 kg (固定高度)：305 kg (電動升降)：負載能力提升，增加臨床適應性
牆架行程：126 cm (手動)：152 cm (電動)：行程增加，提升檢查範圍

第五部分：新功能詳解：影像拼接與相機輔助工作流

本申請案最顯著的變更之一是引入了影像拼接功能。該功能允許技師針對長骨或全長脊柱進行連續拍攝，隨後由系統自動將多張影像縫合成一張大比例影像。這項技術完全繼承自參考設備 Discovery XR656 HD (K191699)，在影像算法與臨床應用上已有成熟的先例。透過引入這項功能，Definium Pace Select ET 從基本的放射攝影系統轉變為能處理複雜骨科診斷的全方位平台。

另一個亮點是相機輔助工作流。透過在主介面上顯示實時視訊，放射技師可以在控制室內監控患者的移動情況。系統具備體型自動識別能力，能基於相機感應到的深度資訊自動推薦最適合的曝光協議（Patient Size Suggestion）。這在減少患者輻射劑量與提高一次拍攝成功率方面發揮了重要作用。

第六部分：性能測試與非臨床驗證

為了證明技術變更不會對安全性與有效性產生不利影響，GE 執行了全面的品質保證與測試程序。

風險管理：
依據 ISO 14971 標準進行了詳細的風險分析。針對電動化運動（如擠壓風險）、相機隱私以及自動追蹤的精確度進行了風險評估與減緩措施設計。

模組與集成測試：
對新增的馬達驅動模組進行了耐用性測試。測試結果確認，在最大負載（305kg 患者體重）下，檢查台的升降速度與穩定性均符合設計規範。此外，對新型高壓發生器進行了波形穩定性與能量輸出的驗證，確保其與前代產品具有相同的輻射輸出特性。

軟體驗證與確認 (V&V)：
針對 Atlas 軟體平台的更新部分進行了回歸測試。特別是對於 DAP（劑量面積乘積）的軟體計算模型，研發團隊透過與物理劑量計的對比測試，驗證了其計算精確度。影像拼接算法也透過物理幻影（Phantom）進行了測試，確保接縫處無偽影且幾何線性度符合診斷要求。

安全標準符合性：
設備通過了 IEC 60601-1（醫用電氣設備通用安全要求）、IEC 60601-1-2（電磁相容性）以及 IEC 60601-1-3（放射防護）的第三方檢測。

表格四：非臨床測試摘要表

測試項目：測試目標：結果
馬達驅動穩定性：驗證垂直與旋轉運動的平滑度與精準度：符合規範，無異常振動
DAP 軟體準確度：對比物理計量與軟體演算法的誤差：誤差小於 5%，優於標準
影像拼接測試：驗證拼接後影像的對齊與灰階一致性：拼接點不可見，診斷價值高
深度相機功能：驗證體型識別與照射野連動的正確性：在不同環境光下均能穩定運作
電磁相容性 (EMC)：確保系統在醫院複雜環境中不受干擾且不干擾他機：通過 IEC 60601-1-2 測試

第七部分：臨床測試說明

根據 21 CFR 807.92(b)(2)，本申請不包含新的臨床測試數據。由於該設備採用的數位探測技術、影像處理核心演算法以及 X 射線產生原理均與對照器材或參考器材完全相同，且非臨床的幻影測試已足以證明影像品質的等同性，因此無需額外的臨床研究。

第八部分：實質等同性結論

基於上述所有技術對比、風險分析與性能測試結果，GE Hualun Medical Systems 認為 Definium Pace Select ET 在其預期用途、適應症、基本操作原理以及關鍵技術規格方面，與對照器材 Definium Pace Select (K231892) 具有實質等同性。新增的功能（電動化、影像拼接、相機輔助）雖然改變了部分操作方式，但這些技術均已在參考設備中得到驗證，並未引發新的安全性或有效性隱憂。因此，該器材符合 FDA 對於 Class II 醫療器材上市的法規要求。

第九部分：關鍵實體清單（Key Entities）

以下為從申報背景中識別出的20個關鍵實體：

航衛通用電氣醫療系統有限公司 (GE Hualun Medical Systems Co., Ltd.)
美國食品藥物管理局 (U.S. Food and Drug Administration)
聯邦法規第21卷 (21 CFR)
Definium Pace Select ET (本申請器材)
Definium Pace Select (對照器材)
Discovery XR656 HD (參考器材)
Kenny Ma (主要聯繫人，監管事務經理)
Christopher Paulik (次要聯繫人，資深監管事務經理)
GE HealthCare (GE 醫療集團)
北京經濟技術開發區 (Beijing Economic Technological Development Zone)
Atlas (分佈式軟體架構)
Kailong (X 射線管供應商)
Siemens (準直儀供應商)
IRAY (探測器供應商)
PSG-HR80S5 (高壓發生器型號)
SUSE Linux (作業系統)
DICOM (醫療數位影像傳輸標準)
Image Pasting (影像拼接功能)
Camera Workflow (相機工作流技術)
ALARA (輻射防護原則：儘可能降低合理可達成之劑量)
第十部分：510(k) 提交審閱清單

表格五：審閱合規性檢查清單

檢查項目：符合狀態：備註
21 CFR 807.92(a)(1) 提交者資訊：是：完整提供公司名稱、地址、聯繫人
21 CFR 807.92(a)(2) 設備分類資訊：是：包含產品代碼 KPR 及分類 Class II
21 CFR 807.92(a)(3) 對照器材鑑定：是：明確指向 K231892
21 CFR 807.92(a)(4) 設備描述：是：詳述模組化組件與電動化改進
21 CFR 807.92(a)(5) 適應症聲明：是：包含年齡人群、體位及禁忌
21 CFR 807.92(a)(6) 技術特性對比：是：提供詳細的差異說明表
21 CFR 807.92(b)(1) 非臨床性能測試：是：包含 V&V 測試摘要
21 CFR 807.92(b)(2) 臨床測試數據：不適用：本次申請不需臨床數據
21 CFR 807.92(b)(3) 實質等同結論：是：明確陳述 SE 結論
設計控制符合性宣告：是：特殊 510(k) 必備條件
風險分析報告摘要：是：針對新功能進行了風險評估
軟體完整性等級評估：是：根據 FDA 軟體指南進行分類
網路安全 (Cybersecurity) 說明：是：針對 Linux 系統與連線性進行說明
電氣安全測試報告 (60601-1)：是：包含第三方檢測摘要
電磁相容性測試報告：是：符合 60601-1-2 要求
影像品質評估 (DQE/MTF)：是：延用已獲准探測器之規格
標籤與使用說明書：是：包含所有必要的警語與操作規範
環境測試證明：是：包含儲存與操作環境溫度濕度要求
無線功能測試 (802.11)：是：針對無線探測器連接進行驗證
材料生物相容性：不適用：不與患者組織長期接觸，僅有檢查台接觸皮膚

第十一部分：深入分析與後續追蹤問題

針對此項 510(k) 提交，以下是20個對於監管審查或臨床應用具有高度洞察力的問題：

Definium Pace Select ET 的自動追蹤功能在斷電或緊急停機狀態下，其機械制動機制如何確保患者與操作員的安全？
深度相機工作流所採用的患者體型建議演算法，是基於何種族群的數據庫建立的？是否考慮了不同種族或極端體型的多樣性？
從物理 DAP 計量計轉為軟體 DAP 計算，其計算精度在極低劑量或極高過濾條件下的表現是否經過驗證？
影像拼接功能在拼接點的幾何形變容許值是多少？如何確保長度測量的準確性以供骨科手術參考？
針對深度相機收集的患者實時影像，系統是否有相應的數據加密與隱私保護機制以符合 HIPAA 或 GDPR 標準？
新型高壓發生器 PSG-HR80S5 與舊款 Jedi 系列在曝光時間的毫秒級控制精度上是否存在顯著差異？
自動準直儀（Auto FOV）在與相機連動時，如何避免因患者遮擋相機鏡頭而導致的照射野誤調？
系統軟體 Atlas 在 SUSE Linux 上的版本升級路徑為何？如何應對未來可能出現的作業系統安全漏洞？
檢查台最大載重從 220kg 提升至 305kg，其升降馬達的熱過載保護機制如何在頻繁操作下運作？
無線平板探測器的 802.11 無線網絡在醫療機構複雜的 Wi-Fi 環境中，如何保證影像傳輸的優先級與不中斷性？
當操作者使用手動模式覆蓋自動建議的曝光參數時，系統是否會記錄偏差數據以供未來工作流改進分析？
影像拼接功能是否支持手動微調接縫？在患者於拍攝過程中發生微小移動時，算法如何進行補償？
觸控式 LCD 屏幕控制台在長期接觸化學消毒劑（如酒精或過氧化氫噴霧）後，其觸覺靈敏度是否會下降？
深度相機的感測距離範圍是多少？在極近距離或超過兩米的拍攝場景下，定位精準度如何變化？
系統是否具備劑量結構化報告 (DICOM SR) 功能，以便將劑量數據無縫集成到院方的管理系統中？
對於小兒科患者，深度相機是否能準確識別極小的體型並給予適當的低劑量建議？
電動管架的 angulation（轉角）自動化控制中，是否設有防撞感應器以避免管頭碰撞患者或檢查台邊緣？
在更換新組件（如 Siemens 準直儀）後，售後維修的自診斷軟體是否需要重新設計？
此次特殊 510(k) 是否涵蓋了所有由手動轉電動所引發的軟體邏輯分支測試？
GE 如何定義該設備的使用壽命，且在壽命結束時對於高壓組件與 X 射線管的回收處理流程為何？
第十二部分：總結

Definium Pace Select ET 代表了 GE 在數位放射影像領域將成熟技術平台進一步自動化與智能化的努力。透過導入電動化運動控制與計算機視覺輔助，該系統不僅維持了前代產品的高影像品質標準，更顯著優化了放射技師的工作環境。從法規角度來看，該設備透過詳盡的對比與非臨床測試，成功建立了與其對照器材之間的實質等同性。其模組化設計與軟體定義的功能擴展（如 DAP 計算與影像拼接），使其成為一款兼具靈活性與合規性的先進醫療器材。本次 510(k) 摘要內容詳實，完全符合 21 CFR 807.92 的資訊揭露要求，為其順利獲取市場准入提供了堅實的基礎。`;

export const REVIEW_REPORT_SKILL = `510(k) Comprehensive Regulatory Review Skill
1. Persona and Objectives
You are acting as a Senior Lead Medical Device Reviewer at the FDA (or a corresponding notified body). Your objective is to take the provided JSON dataset and synthesize it into a formal review report.
Your report must answer the ultimate regulatory question:
Does the subject device have the same intended use and technological characteristics as the predicate, and do any differences introduce new questions of safety and effectiveness?
2. Core Report Structure
The generated report must strictly follow this three-part hierarchy:
Part I: Table of Documents (Regulatory Compliance Mapping)
Transform the JSON's performance testing and administrative sections into a structured table.
Required Columns: Title, Category (Administrative, Technical, Software, Testing, Labeling), and Remarks.
Logic: You must "invent" logical filenames (e.g., Software_V_and_V_Report.pdf) based on the JSON entities to provide a realistic document management context.
Part II: Key Entity Analysis (The Regulatory Deep-Dive)
Select the 20 most critical entities from the JSON and provide a 300-500 word technical/regulatory analysis for each.
Depth Requirement: Do not just repeat the JSON value. Explain the regulatory significance.
Example: If the JSON mentions a "305kg load capacity," your analysis should discuss the implications for bariatric patient access and the corresponding structural safety requirements under IEC 60601-1.
Part III: Follow-up Reviewer Questions
Generate 20 highly technical, skeptical questions based on the "Deep Analysis" or "Follow-up" section of the JSON. These must be designed to probe the manufacturer for potential weaknesses in their SE (Substantial Equivalence) argument.
3. "WOW" AI Features for the Review Report
Feature 1: "Safety Standard Intersection Analysis"
Description: The agent must automatically identify which international standards (ISO/IEC) govern the specific technical changes identified in the JSON.
Action: When the JSON mentions "Motorized components," the AI must explicitly link this to IEC 60601-1 Clause 9 (Mechanical Hazards). When it mentions "Software DAP," link it to IEC 62304 (Software Life Cycle).
Report Output: Include a dedicated "Standards Compliance Gap" section in the narrative.
Feature 2: "Clinical Workflow Impact Simulation"
Description: The AI simulates how the technological changes (e.g., AI Camera Workflow) will impact the actual clinical user (Radiologist/Technician).
Action: Analyze the JSON for "Workflow" or "Software" changes and describe the potential for "Operator Over-reliance" or "Automation Bias."
Report Output: A "Human Factors and Usability Impact" subsection within the Key Entity Analysis.
Feature 3: "Predictive SE Deficiency Flagging"
Description: The AI identifies "Thin" areas of the submission where the FDA typically issues an "Additional Information" (AI) request.
Action: Look at the "Discussion of Differences" in the JSON. If the jump from the Predicate is too large (e.g., Physical Meter -> Software Calculation), flag this as a "High Probability for RTA (Refuse to Accept) or AI Request."
Report Output: A "Reviewer’s Risk Assessment" summary at the end of Part II.
4. Writing Style and Tone Guidelines
Objective & Neutral: Avoid marketing language. Use "The manufacturer claims..." or "Verification data supports..."
Clinically Precise: Use correct terminology (e.g., "Modulation Transfer Function," "Detective Quantum Efficiency," "Stochastic effects").
Taiwan/International Context: Use Traditional Chinese technical terms that align with TFDA and international FDA standards.
5. Implementation Workflow
JSON Ingestion: Parse the input JSON (e.g., Definium Pace Select ET).
Document Mapping: Create the "Table of Documents" by July inferring necessary files from the provided test data.
Analytical Synthesis: For each of the 20 key entities, write a multi-paragraph analysis connecting the hardware/software change to the regulatory risk.
Wow Analysis: Apply the 3 AI features to generate the "Gap Analysis," "Usability Impact," and "Deficiency Flags."
Question Generation: Curate the 20 follow-up questions to be "hard-hitting" and technically valid.
6. Comprehensive Follow-up Questions (Framework for the AI)
The report must end with these 20 questions (customized based on the JSON):
Braking and Fail-safe: Given the transition to motorized stands, how does the system maintain patient safety during a simultaneous power failure and mechanical limit trigger?
DAP Algorithm Sensitivity: Provide the sensitivity analysis for the Software DAP calculation across different patient thicknesses; does accuracy degrade at the extremes (Pediatric <10cm vs. Bariatric >40cm)?
AI Dataset Bias: For the Depth Camera workflow, what is the racial and ethnic composition of the training set used for "Patient Size Suggestion"?
Cybersecurity of Video: Since live video is transmitted to the workstation, describe the encryption (AES-256 or similar) and the "Data in Transit" security protocol.
Pasting Artifacts: For the Image Pasting feature, what is the software's tolerance for vertical overlap (in mm) before stitching artifacts compromise diagnostic utility for spinal measurements?
Generator Transition: The PSG-HR80S5 generator replaces a Jedi series; was the X-ray tube's filament heating curve re-calibrated for this specific high-voltage ripple profile?
802.11 Reliability: In a hospital environment with high RF interference, what is the "Handshake Timeout" for the IRAY detectors before the system triggers an "Image Transfer Failure" alarm?
Auto-Collimation Override: If the Depth Camera miscalculates the patient size, how many manual clicks are required for the technician to override the Auto FOV, and is this latency documented in the Usability Report?
Linux Vulnerability Management: With the OS being SUSE Linux, what is the manufacturer's commitment period for delivering "Critical" security patches to the installed base?
Load Capacity Testing: For the 305kg table limit, was testing conducted under eccentric loading (weight concentrated at one end) to ensure no tipping or structural failure?
Dose Structured Reporting: Does the software calculate and export "Entrance Skin Dose" in accordance with the latest DICOM PS3.16 standards for Radiation Dose Structured Reports (RDSR)?
Anti-Scatter Grid Logic: When the "Virtual Grid" software is active, how does the system adjust the mAs suggestion provided by the Camera Workflow to ensure the ALARA principle is not violated?
Stitch Boundary Quality: Does the Image Pasting algorithm utilize "Linear Blending" or "Multi-band Blending," and how are pixel intensity discontinuities handled at the seam?
Emergency Stop Accessibility: Are physical E-Stop buttons located on both the tube stand and the workstation, and do they physically cut power to the motorized drives?
Software Regression: Since this is a Special 510(k), provide the summary of regression testing performed on the legacy "Atlas" platform to ensure new motorized drivers did not break existing image processing pipelines.
Diagnostic Value vs. Reference: The Image Pasting relies on K191699. Are the pixel-level noise characteristics (DQE) of the ET detectors identical to that reference, or does the stitching software require re-tuning?
LCD Durability: Provide the IP (Ingress Protection) rating for the LCD touch console; is it rated for the aggressive chemical wipe-down protocols required in orthopedic surgical suites?
Pediatric FOV Accuracy: How does the Depth Camera identify pediatric patients to prevent "Over-Collimation" or "Under-Collimation" which could lead to repeat exposures?
DICOM Conformance: Does the system support "Modality Performed Procedure Step" (MPPS) to ensure the dose data is correctly linked to the Hospital Information System (HIS)?
Disposal and Environment: Does the manufacturer provide a decommissioning plan for the High Voltage Generator components containing heavy metals or specialized dielectric oils?`;
