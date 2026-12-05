// Sơ đồ minh hoạ (SVG nội tuyến, tự đổi màu theo sáng/tối)
window.DIA = {
"dialy:1": `<svg viewBox="0 0 560 150" role="img" aria-label="Thứ tự các hành tinh, Trái Đất đứng thứ ba">
<line x1="18" y1="75" x2="545" y2="75" stroke="var(--line)" stroke-width="2" stroke-dasharray="5 6"/>
<circle cx="18" cy="75" r="26" fill="var(--warn)"/><text x="18" y="122" class="dl" text-anchor="middle">Mặt Trời</text>
<circle cx="92" cy="75" r="7" fill="var(--ink-soft)"/><text x="92" y="52" class="ds" text-anchor="middle">1</text><text x="92" y="122" class="dl" text-anchor="middle">Thuỷ</text>
<circle cx="155" cy="75" r="9" fill="var(--ink-soft)"/><text x="155" y="52" class="ds" text-anchor="middle">2</text><text x="155" y="122" class="dl" text-anchor="middle">Kim</text>
<circle cx="225" cy="75" r="13" fill="var(--acc)" stroke="var(--brand-2)" stroke-width="3"/><text x="225" y="48" class="ds" style="fill:var(--brand-2);font-weight:800">3</text><text x="225" y="122" class="dl" style="fill:var(--brand-2);font-weight:800" text-anchor="middle">TRÁI ĐẤT</text>
<circle cx="296" cy="75" r="9" fill="var(--ink-soft)"/><text x="296" y="52" class="ds" text-anchor="middle">4</text><text x="296" y="122" class="dl" text-anchor="middle">Hoả</text>
<circle cx="366" cy="75" r="17" fill="var(--ink-soft)"/><text x="366" y="48" class="ds" text-anchor="middle">5</text><text x="366" y="122" class="dl" text-anchor="middle">Mộc</text>
<circle cx="434" cy="75" r="15" fill="var(--ink-soft)"/><text x="434" y="50" class="ds" text-anchor="middle">6</text><text x="434" y="122" class="dl" text-anchor="middle">Thổ</text>
<circle cx="490" cy="75" r="11" fill="var(--ink-soft)"/><text x="490" y="52" class="ds" text-anchor="middle">7</text><text x="490" y="122" class="dl" text-anchor="middle">Thiên V.</text>
<circle cx="538" cy="75" r="11" fill="var(--ink-soft)"/><text x="538" y="52" class="ds" text-anchor="middle">8</text><text x="538" y="122" class="dl" text-anchor="middle">Hải V.</text></svg>`,

"dialy:3": `<svg viewBox="0 0 560 230" role="img" aria-label="Trục Trái Đất nghiêng sinh ra các mùa trái ngược ở hai bán cầu">
<circle cx="280" cy="115" r="34" fill="var(--warn)"/><text x="280" y="120" class="dl" style="font-weight:800" text-anchor="middle">MẶT TRỜI</text>
<ellipse cx="280" cy="115" rx="250" ry="92" fill="none" stroke="var(--line)" stroke-width="2" stroke-dasharray="5 6"/>
<g><circle cx="52" cy="115" r="30" fill="var(--acc)" opacity=".85"/>
<line x1="42" y1="88" x2="62" y2="142" stroke="var(--brand-2)" stroke-width="3"/>
<text x="52" y="38" class="dl" style="font-weight:800" text-anchor="middle">Tháng 6</text>
<text x="52" y="176" class="ds" text-anchor="middle">Bắc: HẠ</text><text x="52" y="194" class="ds" text-anchor="middle">Nam: ĐÔNG</text></g>
<g><circle cx="508" cy="115" r="30" fill="var(--acc)" opacity=".85"/>
<line x1="498" y1="88" x2="518" y2="142" stroke="var(--brand-2)" stroke-width="3"/>
<text x="508" y="38" class="dl" style="font-weight:800" text-anchor="middle">Tháng 12</text>
<text x="508" y="176" class="ds" text-anchor="middle">Bắc: ĐÔNG</text><text x="508" y="194" class="ds" text-anchor="middle">Nam: HẠ</text></g>
<text x="280" y="214" class="ds" style="font-weight:700" text-anchor="middle">Trục luôn nghiêng &amp; KHÔNG đổi hướng → hai bán cầu thay phiên ngả về Mặt Trời</text></svg>`,

"dialy:4": `<svg viewBox="0 0 560 260" role="img" aria-label="Ba lớp cấu tạo bên trong Trái Đất">
<circle cx="150" cy="130" r="118" fill="var(--acc)" opacity=".22"/>
<circle cx="150" cy="130" r="112" fill="var(--acc)" opacity=".32"/>
<circle cx="150" cy="130" r="62" fill="var(--warn)" opacity=".75"/>
<circle cx="150" cy="130" r="28" fill="var(--no)" opacity=".85"/>
<line x1="150" y1="18" x2="310" y2="42" stroke="var(--ink-soft)" stroke-width="1.5"/>
<line x1="150" y1="78" x2="310" y2="112" stroke="var(--ink-soft)" stroke-width="1.5"/>
<line x1="150" y1="130" x2="310" y2="186" stroke="var(--ink-soft)" stroke-width="1.5"/>
<text x="318" y="36" class="dl" style="font-weight:800">① VỎ TRÁI ĐẤT</text><text x="318" y="56" class="ds">5 – 70 km · rắn chắc · MỎNG nhất</text>
<text x="318" y="106" class="dl" style="font-weight:800">② LỚP MAN-TI</text><text x="318" y="126" class="ds">gần 2 900 km · DÀY nhất</text><text x="318" y="144" class="ds">trên quánh dẻo – dưới rắn</text>
<text x="318" y="180" class="dl" style="font-weight:800">③ NHÂN TRÁI ĐẤT</text><text x="318" y="200" class="ds">trên 3 000 km</text><text x="318" y="218" class="ds">nhân ngoài LỎNG – nhân trong RẮN</text></svg>`,

"khtn:5": `<svg viewBox="0 0 560 240" role="img" aria-label="So sánh tế bào thực vật và tế bào động vật">
<rect x="22" y="34" width="190" height="150" rx="10" fill="var(--acc)" opacity=".18" stroke="var(--ok)" stroke-width="4"/>
<rect x="36" y="48" width="162" height="122" rx="7" fill="none" stroke="var(--ink-soft)" stroke-width="2"/>
<circle cx="88" cy="96" r="22" fill="var(--ink-soft)" opacity=".6"/>
<rect x="120" y="112" width="62" height="44" rx="6" fill="var(--ink-soft)" opacity=".25"/>
<ellipse cx="72" cy="146" rx="15" ry="9" fill="var(--ok)"/><ellipse cx="150" cy="74" rx="15" ry="9" fill="var(--ok)"/>
<text x="117" y="24" class="dl" style="font-weight:800" text-anchor="middle">TẾ BÀO THỰC VẬT</text>
<text x="117" y="204" class="ds" text-anchor="middle">+ Thành tế bào (viền dày)</text>
<text x="117" y="221" class="ds" text-anchor="middle">+ Lục lạp 🟢 + Không bào LỚN</text>
<ellipse cx="420" cy="109" rx="96" ry="76" fill="var(--brand-2)" opacity=".16" stroke="var(--brand-2)" stroke-width="2"/>
<circle cx="398" cy="96" r="22" fill="var(--ink-soft)" opacity=".6"/>
<circle cx="458" cy="140" r="7" fill="var(--ink-soft)" opacity=".3"/><circle cx="376" cy="146" r="6" fill="var(--ink-soft)" opacity=".3"/><circle cx="466" cy="78" r="6" fill="var(--ink-soft)" opacity=".3"/>
<text x="420" y="24" class="dl" style="font-weight:800" text-anchor="middle">TẾ BÀO ĐỘNG VẬT</text>
<text x="420" y="204" class="ds" text-anchor="middle">Không thành tế bào · không lục lạp</text>
<text x="420" y="221" class="ds" text-anchor="middle">Nhiều không bào NHỎ</text></svg>`,

"khtn:6": `<svg viewBox="0 0 560 130" role="img" aria-label="Năm cấp tổ chức của cơ thể đa bào">
${[["Tế bào","🔵"],["Mô","🧩"],["Cơ quan","🫀"],["Hệ cơ quan","🔗"],["Cơ thể","🧍"]].map((p,i)=>{
const x=18+i*110;return `<rect x="${x}" y="30" width="92" height="56" rx="12" fill="var(--acc)" opacity="${0.16+i*0.13}" stroke="var(--acc)" stroke-width="2"/>
<text x="${x+46}" y="56" text-anchor="middle" style="font-size:19px">${p[1]}</text>
<text x="${x+46}" y="76" class="dl" style="font-weight:800" text-anchor="middle">${p[0]}</text>
${i<4?`<path d="M${x+96} 58 l10 0 m-5 -5 l5 5 l-5 5" stroke="var(--ink-soft)" stroke-width="2.5" fill="none" stroke-linecap="round"/>`:""}`;}).join("")}
<text x="280" y="114" class="ds" style="font-weight:700" text-anchor="middle">Thuộc câu: “Tế – Mô – Cơ – Hệ – Thể”. Đơn vị CƠ BẢN là TẾ BÀO.</text></svg>`,

"khtn:3": `<svg viewBox="0 0 560 150" role="img" aria-label="Một tế bào phân chia liên tiếp cho 2 mũ n tế bào con">
${[0,1,2,3,4].map(i=>{const x=36+i*118;const n=Math.pow(2,i);
return `<text x="${x}" y="34" class="dl" style="font-weight:800" text-anchor="middle">Lần ${i}</text>
<circle cx="${x}" cy="72" r="${i===0?20:Math.max(7,20-i*3)}" fill="var(--acc)" opacity=".8"/>
<text x="${x}" y="116" class="dl" style="font-weight:800;fill:var(--brand-2)" text-anchor="middle">2${["⁰","¹","²","³","⁴"][i]} = ${n}</text>
${i<4?`<path d="M${x+28} 72 l22 0 m-9 -7 l9 7 l-9 7" stroke="var(--ink-soft)" stroke-width="2.5" fill="none" stroke-linecap="round"/>`:""}`;}).join("")}
<text x="280" y="142" class="ds" style="font-weight:700" text-anchor="middle">Số tế bào con = (số tế bào ban đầu) × 2ⁿ</text></svg>`,

"congnghe:2": `<svg viewBox="0 0 560 190" role="img" aria-label="Bốn nhóm thực phẩm chính">
${[["🍚","ĐƯỜNG BỘT","Năng lượng chủ yếu","Cơm, ngô, khoai"],["🍖","CHẤT ĐẠM","Xây dựng tế bào","Thịt, cá, trứng"],["🥑","CHẤT BÉO","Năng lượng dự trữ","Dầu, mỡ, bơ, lạc"],["🥬","VITAMIN & K.CHẤT","Tăng đề kháng","Rau, củ, quả"]].map((p,i)=>{
const x=12+i*137;return `<rect x="${x}" y="18" width="126" height="126" rx="16" fill="var(--acc)" opacity="${0.12+i*0.05}" stroke="var(--acc)" stroke-width="2"/>
<text x="${x+63}" y="58" text-anchor="middle" style="font-size:30px">${p[0]}</text>
<text x="${x+63}" y="84" class="dl" style="font-weight:800;font-size:11px" text-anchor="middle">${p[1]}</text>
<text x="${x+63}" y="105" class="ds" text-anchor="middle">${p[2]}</text>
<text x="${x+63}" y="126" class="ds" style="opacity:.8" text-anchor="middle">${p[3]}</text>`;}).join("")}
<text x="280" y="170" class="ds" style="font-weight:700" text-anchor="middle">💧 Nước KHÔNG thuộc 4 nhóm trên nhưng rất thiết yếu:</text>
<text x="280" y="186" class="ds" text-anchor="middle">vận chuyển chất dinh dưỡng · thải độc · điều hoà thân nhiệt</text></svg>`,

"nguvan:1": `<svg viewBox="0 0 560 200" role="img" aria-label="Cách gieo vần của thơ lục bát">
<text x="20" y="30" class="dl" style="font-weight:800">LUẬT GIEO VẦN LỤC BÁT</text>
<text x="20" y="66" class="dv">Công</text><text x="78" y="66" class="dv">cha</text><text x="128" y="66" class="dv">như</text><text x="184" y="66" class="dv">núi</text><text x="232" y="66" class="dv">Thái</text><text x="290" y="66" class="dv" style="fill:var(--brand-2);font-weight:800">Sơn</text>
<text x="500" y="66" class="ds" text-anchor="end">← câu LỤC (6 tiếng)</text>
<text x="20" y="118" class="dv">Nghĩa</text><text x="92" y="118" class="dv">mẹ</text><text x="140" y="118" class="dv">như</text><text x="196" y="118" class="dv">nước</text><text x="262" y="118" class="dv" style="fill:var(--brand-2);font-weight:800">trong</text><text x="330" y="118" class="dv">nguồn</text><text x="404" y="118" class="dv">chảy</text><text x="456" y="118" class="dv" style="fill:var(--ok);font-weight:800">ra</text>
<text x="540" y="140" class="ds" text-anchor="end">← câu BÁT (8 tiếng)</text>
<path d="M305 74 C305 94 285 96 282 108" stroke="var(--brand-2)" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<text x="258" y="152" class="ds" style="fill:var(--brand-2);font-weight:700">tiếng 6 ↔ tiếng 6</text>
<text x="20" y="182" class="ds" style="font-weight:700">Rồi tiếng thứ 8 câu bát (“ra”) lại vần với tiếng thứ 6 của câu lục tiếp theo · Nhịp CHẴN 2/2/2</text></svg>`,

"lichsu:3": `<svg viewBox="0 0 560 180" role="img" aria-label="Nhà Tần thống nhất Trung Quốc năm 221 trước Công nguyên">
<line x1="30" y1="70" x2="530" y2="70" stroke="var(--line)" stroke-width="4" stroke-linecap="round"/>
<circle cx="90" cy="70" r="11" fill="var(--ink-soft)"/><text x="90" y="46" class="dl" style="font-weight:800" text-anchor="middle">Xuân Thu – Chiến Quốc</text><text x="90" y="98" class="ds" text-anchor="middle">Đất nước chia cắt</text><text x="90" y="114" class="ds" text-anchor="middle">các nước đánh nhau</text>
<circle cx="280" cy="70" r="17" fill="var(--brand-2)"/><text x="280" y="40" class="dl" style="font-weight:800;fill:var(--brand-2)" text-anchor="middle">NĂM 221 TCN</text><text x="280" y="104" class="ds" style="font-weight:700" text-anchor="middle">Tần Thuỷ Hoàng thống nhất</text><text x="280" y="120" class="ds" text-anchor="middle">xưng Hoàng đế · chia quận, huyện</text><text x="280" y="136" class="ds" text-anchor="middle">thống nhất chữ viết – tiền – đo lường</text>
<circle cx="470" cy="70" r="11" fill="var(--ok)"/><text x="470" y="46" class="dl" style="font-weight:800" text-anchor="middle">Chế độ phong kiến</text><text x="470" y="98" class="ds" text-anchor="middle">Địa chủ</text><text x="470" y="114" class="ds" text-anchor="middle">⇅ nộp địa tô</text><text x="470" y="130" class="ds" text-anchor="middle">Nông dân lĩnh canh</text>
<text x="280" y="170" class="ds" style="font-weight:700" text-anchor="middle">Quan hệ bóc lột Địa chủ ⇄ Nông dân lĩnh canh ra đời = chế độ phong kiến được xác lập</text></svg>`
};
