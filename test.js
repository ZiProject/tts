import { getEdgeTTS, getEdgeTTSVoices } from "./dist/index.js";
import { writeFileSync } from "fs";

const audio = await getEdgeTTS(
	`Chào bạn! Ziji đây. Để Ziji kể bạn nghe một câu chuyện nhỏ nhé:

Ngày xửa ngày xưa, trong một khu rừng già rậm rạp, có một con cú mèo tên là Oliver. Oliver không giống những con cú khác, nó không thích săn chuột hay ngủ ngày. Thay vào đó, Oliver có một niềm đam mê kỳ lạ: sưu tầm những viên đá phát sáng.

Mỗi đêm trăng tròn, khi cả khu rừng chìm vào giấc ngủ, Oliver lại lặng lẽ bay đi. Đôi mắt tinh anh của nó lướt qua từng khe đá, từng gốc cây cổ thụ, tìm kiếm những viên đá lấp lánh như sao trời. Có viên màu xanh ngọc bích, có viên đỏ rực như than hồng, lại có viên tím biếc huyền ảo. Oliver cẩn thận mang chúng về tổ, xếp chúng thành một bộ sưu tập lung linh dưới ánh trăng.

Một đêm nọ, khi đang bay qua một hang động tối tăm, Oliver nhìn thấy một ánh sáng yếu ớt le lói từ sâu bên trong. Tò mò, nó bay vào. Ở cuối hang động là một viên đá lớn nhất, rực rỡ nhất mà Oliver từng thấy, nó phát ra một thứ ánh sáng vàng kim ấm áp. Khi Oliver chạm vào viên đá, cả hang động bỗng bừng sáng, và một giọng nói vang vọng khắp nơi: "Ngươi đã tìm thấy viên đá của sự thật. Hãy sử dụng ánh sáng của nó để soi rọi những điều chưa rõ ràng."

Oliver mang viên đá về tổ. Từ đêm đó, khi có bất kỳ tranh cãi hay hiểu lầm nào xảy ra trong rừng, Oliver chỉ cần chiếu ánh sáng từ viên đá. Mọi khúc mắc đều được giải đáp, mọi sự thật đều được phơi bày. Oliver không chỉ là một con cú sưu tầm đá nữa, mà còn trở thành một nhà hiền triết, mang lại sự bình yên cho cả khu rừng nhờ vào niềm đam mê kỳ lạ của mình.

Và thế là, từ một sở thích tưởng chừng vô nghĩa, Oliver đã tìm thấy mục đích sống thật sự của mình!`,
	{
		voice: "vi-VN-HoaiMyNeural",
		rate: "+10%",
		pitch: "+0Hz",
	},
);

writeFileSync("output.mp3", audio);

const voices = await getEdgeTTSVoices();

// Filter by locale
const japanese = voices.filter((v) => v.Locale.startsWith("vi-"));
const female = voices.filter((v) => v.Gender === "Female");

console.log(voices.map((v) => `${v.ShortName} (${v.Locale}, ${v.Gender})`));

console.log(
	"Japanese voices:",
	japanese.map((v) => v.ShortName),
);
