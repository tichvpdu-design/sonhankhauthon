/* ---------- Trang Hướng dẫn sử dụng ---------- */
// Mỗi mục: {k mã, t tên, m câu mở đầu, p các phần [{h tiêu đề nhỏ, b các bước, a ảnh}], l lưu ý, go [trang, chữ trên nút], x từ khóa tìm thêm}
// Bước bắt đầu bằng * là bước có số đánh trên ảnh (số trên ảnh = số thứ tự bước). {mã|chữ} là liên kết sang mục khác.
// Ảnh ở assets/huongdan/<tên>.webp, chụp bằng tools/chup-huong-dan.js từ hộ thử giả định. Sửa giao diện thì chạy lại để ảnh khớp.
const HDN=[
["Bắt đầu",[
 {k:"mo",t:"Mở sổ lần đầu",m:"Khai tên thôn trước khi nhập hộ, vì phần mềm lấy tên thôn để tạo mã hộ.",go:["set","Mở Cài đặt"],x:"cài đặt tên thôn xã tỉnh mã hộ bắt đầu",
  p:[{a:"mo",b:["*Bấm <b>Cài đặt</b> ở menu bên trái.","*Gõ tên thôn, tên xã, tên tỉnh.","*Bấm <b>Lưu thông tin</b>.","Sang trang <b>Hộ gia đình</b> và {themho|thêm hộ đầu tiên}. Đã có danh sách trên Excel thì {nhap|nhập từ Excel} cho nhanh."]}],
  l:["Ghi đúng tên thôn, tên xã ngay từ đầu. Mã kích hoạt gắn với hai tên này, đổi tên thì phải xin mã mới."]},
 {k:"mh",t:"Làm quen màn hình",m:"Trang Tổng quan cho biết ngay thôn có bao nhiêu hộ, bao nhiêu người và việc gì đang cần xử lý.",go:["home","Mở Tổng quan"],x:"tổng quan menu giao diện tối sáng phóng to cỡ chữ",
  p:[{a:"mh",b:["*Menu bên trái để mở các trang. Con số bên cạnh là số việc cần xem ở trang đó.","*Số hộ, số nhân khẩu và các con số chung của thôn.","*Việc cần xử lý. Bấm vào dòng nào thì mở danh sách của việc đó.","*Nút <b>Thêm hộ mới</b>.","*Nút đổi giao diện sáng, tối."]}],
  l:["Chữ nhỏ khó đọc: vào menu <b>Xem</b> ở góc trên bên trái cửa sổ, chọn <b>Phóng to chữ</b>."]},
 {k:"thu",t:"Tập dùng với 90 hộ thử",m:"Nên tập trên hộ thử trước khi nhập số liệu thật. Họ tên, số điện thoại, số định danh của hộ thử đều do máy tự sinh.",go:["io","Mở Nhập, xuất dữ liệu"],x:"dữ liệu thử giả định demo xóa hộ thử tập",
  p:[{a:"thu",b:["Bấm <b>Nhập, xuất dữ liệu</b> ở menu bên trái.","*Bấm <b>Tạo 90 hộ thử</b>.","*Tập xong, quay lại đây bấm <b>Xóa 90 hộ thử</b>. Hộ thật trong sổ không bị ảnh hưởng."]}],
  l:["Chưa có mã kích hoạt thì sổ nhận tối đa 100 hộ, nên tạo hộ thử lúc sổ còn trống hoặc mới có dưới 10 hộ.","Đừng nhập người thật vào hộ thử. Xóa hộ thử là xóa luôn mọi người trong hộ đó."]},
 {k:"kh",t:"Nhập mã kích hoạt",m:"Chưa có mã vẫn dùng đủ chức năng với tối đa 100 hộ, không giới hạn số ngày. Thôn trên 100 hộ cần mã kích hoạt.",go:["set","Mở Cài đặt"],x:"bản quyền dùng thử 100 hộ chỉ xem mua mã",
  p:[{a:"kh",b:["Bấm <b>Cài đặt</b>, kiểm tra tên thôn, tên xã đã đúng chưa.","Gửi tên thôn, tên xã cho tác giả theo số ở trang <b>Liên hệ hỗ trợ</b> để nhận mã.","*Dán mã vào ô này. Mã bắt đầu bằng SNK.","*Bấm <b>Kích hoạt</b>."]}],
  l:["Quá 100 hộ mà chưa có mã, hoặc mã hết hạn, phần mềm chuyển sang chỉ xem. Vẫn tra cứu và xuất Excel được, không mất dữ liệu."]}]],
["Hộ và người",[
 {k:"themho",t:"Thêm hộ mới",m:"Nhập chủ hộ trước, sau đó thêm từng người trong nhà.",go:["ho","Mở Hộ gia đình"],x:"thêm người nhập hộ chủ hộ khai sinh sinh con",
  p:[{h:"Nhập chủ hộ",a:"themho",b:["Bấm <b>Thêm hộ mới</b> ở góc trên bên phải.","*Điền thông tin chủ hộ. Ô có dấu * là bắt buộc.","*Mã hộ do phần mềm tự cấp, không phải nhập.","*Bấm <b>Lưu</b>."]},
   {h:"Thêm người vào hộ",a:"themng",b:["Vào trang <b>Hộ gia đình</b>, bấm chọn hộ ở danh sách bên trái.","*Bấm <b>Thêm người</b>, điền thông tin, chọn quan hệ với chủ hộ rồi bấm <b>Lưu</b>. Trẻ mới sinh cũng thêm ở đây."]}],
  l:["Cả nhà đông người thì {nhanh|nhập nhanh cả hộ} trên một bảng sẽ đỡ mất thời gian hơn."]},
 {k:"nhanh",t:"Nhập nhanh cả hộ",m:"Nhập cả nhà trên một bảng giống Excel, mỗi dòng một người.",go:["ho","Mở Hộ gia đình"],x:"nhập nhanh bảng nhiều người",
  p:[{a:"nhanh",b:["Ở trang <b>Hộ gia đình</b>, bấm <b>Nhập nhanh hộ mới</b>.","*Dòng đầu là chủ hộ. Gõ xong một ô, bấm phím Tab để sang ô bên cạnh.","*Chọn quan hệ của từng người với chủ hộ.","*Nhà đông người thì bấm <b>Thêm dòng</b>. Dòng để trống không bị lưu.","*Bấm <b>Lưu cả hộ</b>."]}],
  l:["Hộ đã có trong sổ: mở hộ đó, bấm nút <b>Nhập nhanh</b> để bổ sung thêm người.","Đảng viên, chính sách, bảo hiểm y tế… bổ sung sau ở trang của từng người."]},
 {k:"nguoi",t:"Xem, sửa thông tin một người",m:"Ở danh sách nào cũng vậy, bấm vào tên là mở trang của người đó.",go:["nk","Mở Nhân khẩu"],x:"sửa thông tin thẻ cơ bản đảng viên chính sách bhyt lao động",
  p:[{a:"nguoi",b:["Bấm vào tên người cần xem.","*Thông tin chia thành các thẻ: Cơ bản, Ảnh căn cước, Đảng, Chính sách, BHYT, Lao động… Bấm thẻ cần xem.","*Bấm <b>Sửa thông tin</b>, sửa xong bấm <b>Lưu</b>. Đổi ý thì bấm <b>Hủy sửa</b>.","*Bấm <b>Quay lại</b> để về danh sách."]}],
  l:["Nhập ngày sinh xong, phần mềm tự tính tuổi, lớp đang học và các mốc cần nhắc."]},
 {k:"anh",t:"Ảnh đại diện, ảnh căn cước",m:"Ảnh lưu ngay trên máy tính, không gửi đi đâu.",go:["ho","Mở Hộ gia đình"],x:"chụp ảnh cccd căn cước mặt trước mặt sau thay ảnh avatar",
  p:[{h:"Ảnh đại diện",a:"anh1",b:["Mở trang của người đó.","*Bấm <b>Thêm ảnh</b> dưới khung ảnh, chọn ảnh trên máy, xem lại rồi bấm <b>Lưu ảnh</b>. Muốn thay thì bấm <b>Đổi ảnh</b>.","Ảnh chủ hộ đổi được ngay ở trang hộ. Bấm vào ảnh để xem cỡ lớn."]},
   {h:"Ảnh căn cước",a:"anh2",b:["*Mở thẻ <b>Ảnh căn cước</b>, bấm <b>Sửa thông tin</b>.","*Bấm <b>Chọn ảnh</b> ở từng mặt. Ảnh nằm ngang thì bấm <b>Xoay</b>.","*Bấm <b>Lưu</b>."]}],
  l:["Chỉ chụp căn cước khi người đó đồng ý và cần cho công việc.","Tên tệp ảnh tự ghi mã hộ, chủ hộ, họ tên và loại ảnh. Xem tệp ở menu <b>Tệp → Mở thư mục dữ liệu</b>, thư mục <b>Anh</b>. Không sửa phần trong ngoặc vuông ở cuối tên tệp.","Ảnh không nằm trong tệp Excel, phải {saoluu|sao lưu riêng}."]},
 {k:"hoso",t:"Hồ sơ hộ, gia đình văn hóa",m:"Hồ sơ hộ ghi những thông tin chung của cả nhà.",go:["ho","Mở Hộ gia đình"],x:"gia đình văn hóa nhà ở nước sạch điện nhà tiêu internet hỗ trợ sản xuất kinh doanh giỏi hộ nghèo",
  p:[{a:"hoso",b:["Ở trang <b>Hộ gia đình</b>, chọn hộ rồi bấm <b>Sửa hồ sơ hộ</b>.","*Hộ nghèo, cận nghèo: bấm <b>Thêm năm</b>, chọn năm và diện.","*Điều kiện sống: nhà ở, nước sạch, nhà tiêu, điện lưới."]},
   {a:"hoso2",b:["Kéo xuống dưới để ghi Internet, mạng di động.","*Gia đình văn hóa: tích vào những năm hộ được công nhận.","*Hộ sản xuất, kinh doanh giỏi và những lần được hỗ trợ.","*Bấm <b>Lưu</b>."]}],
  l:["Cập nhật hộ nghèo cho cả thôn cùng lúc thì dùng {ngheo|bảng theo năm}, không phải mở từng hộ."]},
 {k:"tach",t:"Tách hộ",m:"Dùng khi con cái ra ở riêng, lập thành hộ mới trong thôn.",go:["ho","Mở Hộ gia đình"],x:"tách khẩu ra ở riêng lập hộ mới cưới",
  p:[{a:"tach1",b:["Ở trang <b>Hộ gia đình</b>, chọn hộ rồi bấm <b>Tách hộ</b>. Không thấy nút thì bấm <b>Thao tác khác</b>.","*Chọn người làm chủ hộ mới.","*Bấm <b>Tiếp tục</b>."]},
   {a:"tach2",b:["*Mã hộ mới tự cấp. Ngày tách hộ ghi hay không đều được.","*Tích những người cùng sang hộ mới, xem lại quan hệ phần mềm gợi ý.","*Bấm <b>Tách hộ</b>."]}]},
 {k:"chuyen",t:"Chuyển sang hộ khác trong thôn",m:"Dùng khi một người về ở với hộ khác đã có trong sổ, ví dụ lấy vợ, lấy chồng trong thôn.",go:["ho","Mở Hộ gia đình"],x:"chuyển khẩu nhập khẩu kết hôn lấy chồng lấy vợ",
  p:[{a:"chuyen",b:["Ở trang hộ, bấm <b>Chuyển khẩu</b>. Không thấy nút thì bấm <b>Thao tác khác</b>. Chọn người chuyển, bấm <b>Tiếp tục</b>.","*Gõ tên chủ hộ hoặc mã hộ để tìm hộ chuyển đến, bấm chọn.","*Chọn quan hệ với chủ hộ mới.","*Bấm <b>Chuyển khẩu</b>."]}],
  l:["Người chuyển là chủ hộ thì phải chọn thêm chủ hộ mới cho hộ cũ."]},
 {k:"di",t:"Chuyển đi khỏi thôn",m:"Dùng khi cả hộ hoặc một số người chuyển hẳn đi nơi khác.",go:["ho","Mở Hộ gia đình"],x:"chuyển đi nơi khác cắt khẩu tạm vắng",
  p:[{a:"di",b:["Ở trang hộ, bấm <b>Chuyển đi</b>. Không thấy nút thì bấm <b>Thao tác khác</b>.","*Để dấu tích ở người chuyển đi, bỏ tích người ở lại.","*Ghi ngày chuyển đi và nơi đến.","*Chủ hộ đi mà còn người ở lại thì chọn chủ hộ mới.","*Bấm <b>Ghi chuyển đi</b>."]}],
  l:["Người chuyển đi vẫn còn trong sổ để tra cứu, tên gạch ngang, không tính vào số liệu của thôn.","Chỉ đi làm ăn xa, khi về vẫn ở thôn thì mở trang người đó, đổi <b>Tình trạng cư trú</b> thành <b>Tạm vắng</b>."]},
 {k:"mat",t:"Có người qua đời",m:"Không xóa người đã mất khỏi sổ. Ghi ngày mất để báo cáo biến động dân số đúng.",go:["ho","Mở Hộ gia đình"],x:"chết mất khai tử neo đơn không còn người đổi chủ hộ",
  p:[{a:"mat",b:["Mở trang của người đó, bấm <b>Sửa thông tin</b>.","*Ở ô <b>Tình trạng cư trú</b>, chọn <b>Đã mất</b>.","*Ghi ngày mất.","*Bấm <b>Lưu</b>."]}],
  l:["Người mất là chủ hộ: mở người sẽ làm chủ hộ mới, sửa <b>Quan hệ với chủ hộ</b> thành <b>Chủ hộ</b>, rồi sửa lại quan hệ của những người khác.","Hộ chỉ có một người mà người đó mất: hộ tự xuống cuối danh sách, ghi <b>Không còn người</b>, giữ lại để tra cứu và không tính vào số hộ của thôn."]},
 {k:"nham",t:"Nhập nhầm, nhập trùng một người",m:"Phần mềm không xóa hẳn mà cất hồ sơ nhập nhầm đi, khi cần vẫn lấy lại được.",go:["nk","Mở Nhân khẩu"],x:"xóa người lưu trữ trùng nhầm khôi phục",
  p:[{a:"nham",b:["Mở trang của người nhập nhầm, bấm <b>Sửa thông tin</b>, kéo xuống cuối thẻ <b>Cơ bản</b>.","*Bấm <b>Lưu trữ hồ sơ (nhập nhầm, trùng)</b>, ghi lý do rồi bấm <b>Lưu</b>."]}],
  l:["Muốn lấy lại: ở trang <b>Nhân khẩu</b>, mở <b>Bộ lọc</b>, chọn tình trạng cư trú <b>Lưu trữ</b>, mở người đó và đổi lại tình trạng cư trú."]}]],
["Tìm và theo dõi",[
 {k:"tim",t:"Tìm và lọc danh sách",m:"Trang Nhân khẩu có mọi người trong thôn, lọc được theo tuổi, giới tính, nghề nghiệp, diện hộ…",go:["nk","Mở Nhân khẩu"],x:"tìm kiếm lọc tuổi nam nữ danh sách chọn cột sắp xếp",
  p:[{a:"tim",b:["*Gõ tên, mã hộ, số định danh hoặc số điện thoại. Không cần gõ dấu.","*Lọc theo tuổi, ví dụ từ 6 đến 14.","*Bấm <b>Bộ lọc</b> để chọn giới tính, dân tộc, nghề nghiệp, đoàn thể, bảo hiểm y tế…","*<b>Lọc nhanh</b> có sẵn danh sách hay dùng: trẻ 6 đến 14 tuổi, nam 17 đến 25 tuổi, phụ nữ 15 đến 49 tuổi…","*<b>Chọn cột</b> để hiện thêm thông tin. Bấm vào tên cột để sắp xếp.","*Lọc xong thì in hoặc xuất Excel đúng danh sách đang thấy."]}],
  l:["Bấm <b>Xóa lọc</b> để xem lại tất cả mọi người."]},
 {k:"nangcao",t:"Lọc nâng cao, lưu bộ lọc",m:"Dùng khi cần lọc nhiều điều kiện cùng lúc và dùng lại nhiều lần.",go:["nk","Mở Nhân khẩu"],x:"nâng cao điều kiện và hoặc lưu bộ lọc",
  p:[{a:"nangcao",b:["Ở trang <b>Nhân khẩu</b>, bấm <b>Nâng cao</b>.","*Mỗi dòng là một điều kiện: chọn thông tin, cách so sánh, giá trị.","*Bấm <b>Thêm điều kiện</b> nếu cần lọc kỹ hơn.","*Chọn người phải đúng tất cả điều kiện, hay chỉ cần đúng một.","*Bấm <b>Lưu</b>, đặt tên. Lần sau mở lại trong <b>Lọc nhanh</b>."]}]},
 {k:"viec",t:"Việc cần làm",m:"Phần mềm tự dò sổ rồi nhắc: dữ liệu sai, nghĩa vụ quân sự, học tập, tảo hôn, căn cước, mừng thọ.",go:["g:data","Mở Việc cần làm"],x:"rà soát dữ liệu cảnh báo nhắc việc nghĩa vụ quân sự học tập tảo hôn mừng thọ màu đỏ vàng",
  p:[{a:"viec",b:["*Chọn loại việc ở hàng trên cùng.","*Chọn từng vấn đề ở cột bên trái.","*Bấm vào tên để mở và sửa luôn. Sửa đúng rồi thì dòng nhắc tự mất."]}],
  l:["<b>Đỏ</b> là sai hoặc vi phạm, cần xử lý trước. <b>Vàng</b> là cần kiểm tra lại. <b>Xanh</b> là việc đến hạn trong năm.","Nhắc việc dựa trên số liệu đã nhập, không thay cho kết luận của cơ quan chức năng."]},
 {k:"ngheo",t:"Hộ nghèo, cận nghèo theo năm",m:"Mỗi năm có kết quả rà soát thì nhập một lần cho cả thôn. Hộ mới thoát nghèo do phần mềm tự tính.",go:["g:ngheo","Mở Hộ nghèo"],x:"hộ nghèo cận nghèo thoát nghèo rà soát năm",
  p:[{a:"ngheo",b:["Bấm <b>Nghèo, chính sách</b>, rồi bấm <b>Cập nhật danh sách hộ nghèo, cận nghèo theo năm</b>.","*Kiểm tra đúng năm cần nhập.","*Bấm <b>Chép diện năm</b> trước để điền sẵn, sau đó chỉ sửa những hộ thay đổi.","*Chọn diện của từng hộ. Để trống là không thuộc diện.","*Bấm <b>Lưu</b>, kể cả khi không hộ nào thay đổi."]}]},
 {k:"bhyt",t:"Gia hạn thẻ bảo hiểm y tế",m:"Ghi hạn thẻ mới cho nhiều người cùng lúc khi đã nhận thẻ hoặc danh sách cấp thẻ.",go:["g:bhyt","Mở Bảo hiểm y tế"],x:"bhyt bảo hiểm y tế hết hạn gia hạn hàng loạt",
  p:[{a:"bhyt",b:["Bấm <b>Nghèo, chính sách</b>, chọn thẻ <b>Bảo hiểm y tế</b>, bấm <b>Gia hạn thẻ BHYT hàng loạt</b>.","*Mọi người được gom theo ngày hết hạn. Ghi hạn mới cho từng nhóm.","*Bỏ tích người chưa nhận thẻ mới.","*Bấm <b>Lưu</b>."]}],
  l:["Hộ đã thoát nghèo, trẻ đã đủ 6 tuổi không được tích sẵn. Kiểm tra lại nhóm đối tượng trước khi gia hạn."]},
 {k:"trang",t:"Trang nào theo dõi việc gì",m:"Mỗi trang đều có danh sách in được và xuất Excel được. Bấm vào tên trang để mở.",x:"đảng viên an ninh lao động internet căn cước chính sách biến động danh sách trang",
  bang:[["g:cutru","Biến động cư trú","Sinh, mất, chuyển đến, chuyển đi, tạm vắng, tạm trú theo tháng, theo năm"],["g:nvqs","Nghĩa vụ quân sự","Nam đủ 17 tuổi đăng ký lần đầu, người trong độ tuổi gọi nhập ngũ chưa đăng ký"],["g:hoc","Học tập, tuyển sinh","Trẻ vào mẫu giáo, lớp 1, lớp 6, lớp 10; trẻ trong độ tuổi không đi học"],["g:hn","Hôn nhân, tảo hôn","Người kết hôn khi chưa đủ tuổi"],["g:cccd","Căn cước","Người đến tuổi làm thẻ, đổi thẻ"],["g:tho","Mừng thọ","Người cao tuổi đến tuổi mừng thọ"],["g:cs","Chính sách xã hội","Người có công, bảo trợ xã hội, khuyết tật, người có uy tín"],["g:ld","Lao động, việc làm","Người có việc làm, chưa có việc, nhu cầu học nghề"],["g:sxkd","Hộ SXKD giỏi","Hộ sản xuất, kinh doanh giỏi theo cấp công nhận"],["g:net","Internet, mạng di động","Nhà mạng các hộ đang dùng, chất lượng sóng"],["g:dang","Đảng viên","Đảng viên, dự bị, tuổi Đảng xét tặng Huy hiệu, quần chúng ưu tú"],["g:an","An ninh, trật tự","Thông tin nhạy cảm, chỉ ghi theo văn bản của cơ quan có thẩm quyền"]]}]],
["Thu, chi của thôn",[
 {k:"quy",t:"Ghi thu, ghi chi",m:"Sổ quỹ tự cộng trừ. Lúc nào cũng thấy mỗi quỹ đang còn bao nhiêu tiền.",go:["tc","Mở Thu, chi của thôn"],x:"sổ quỹ phiếu thu phiếu chi tiền thêm quỹ số dư",
  p:[{a:"quy1",b:["Bấm <b>Thu, chi của thôn</b> ở menu bên trái.","*Bấm vào quỹ, chọn <b>Sửa quỹ</b> để ghi số tiền có sẵn khi bắt đầu dùng. Có quỹ riêng thì bấm <b>Thêm quỹ</b>.","*Bấm <b>Ghi thu</b> hoặc <b>Ghi chi</b>.","*Bấm vào một dòng để sửa hoặc in phiếu."]},
   {a:"quy2",b:["*Ghi số tiền, ngày, nội dung, người nộp hoặc người nhận, chọn quỹ.","*Bấm <b>Lưu</b>. Số phiếu tự đánh."]}]},
 {k:"gop",t:"Thu tiền đóng góp của các hộ",m:"Phần mềm tự tính mỗi hộ phải nộp bao nhiêu và nhớ hộ nào chưa nộp.",go:["tc","Mở Thu, chi của thôn"],x:"đóng góp quỹ thôn nộp tiền khẩu lao động miễn hộ nghèo chưa nộp",
  p:[{h:"Lập khoản đóng góp",a:"gop1",b:["Mở thẻ <b>Đóng góp của hộ</b>, bấm <b>Lập khoản đóng góp</b>.","*Ghi tên khoản.","*Chọn tính theo hộ, theo nhân khẩu hay theo lao động.","*Ghi mức thu, hạn nộp.","*Hộ nghèo, cận nghèo được tích miễn sẵn, bỏ tích nếu không miễn.","*Xem số dự kiến rồi bấm <b>Lập khoản</b>."]},
   {h:"Ghi hộ nộp tiền",a:"gop2",b:["*Bấm <b>Chưa nộp đủ</b> để xem những hộ còn thiếu.","*Hộ nộp đủ thì bấm <b>Đã nộp</b>, tiền tự vào sổ quỹ.","*Hộ nộp một phần, được miễn hoặc cần in phiếu thu thì bấm <b>Chi tiết</b>.","*In hoặc xuất danh sách để đi thu."]}]},
 {k:"ck",t:"In bảng công khai, khóa sổ",m:"Dùng khi họp thôn hoặc cuối năm.",go:["tc","Mở Thu, chi của thôn"],x:"công khai báo cáo khóa sổ cuối năm quý tháng",
  p:[{a:"ck",b:["Ở trang Thu, chi của thôn, mở thẻ <b>Báo cáo, công khai</b>.","*Chọn cả năm, quý hoặc tháng. Chọn quỹ cần công khai.","*Xem trước bảng ở bên phải.","*Bấm <b>In bảng công khai</b>.","*Công khai xong thì bấm <b>Khóa sổ</b> để không ai sửa số của năm đó."]}],
  l:["Bảng công khai chỉ ghi số tổng, không nêu tên hộ chưa nộp."]}]],
["Excel và in",[
 {k:"xuat",t:"Xuất Excel, in danh sách",m:"Trang nào có danh sách là có nút In và nút Excel. Danh sách nào cũng kèm cột Chủ hộ.",go:["nk","Mở Nhân khẩu"],x:"xuất excel in chọn cột bố mẹ học sinh thông tin kèm theo",
  p:[{a:"xuat",b:["Mở danh sách cần lấy, bấm <b>Excel</b> hoặc <b>In</b>.","*Những cột này luôn có.","*Tích thêm hoặc bỏ bớt thông tin. Phần mềm tích sẵn theo loại danh sách, ví dụ học sinh có tên bố, mẹ và số điện thoại.","*Mở thêm để chọn từ tất cả thông tin trong sổ.","*Xem trước vài dòng đầu.","*Bấm <b>Xuất Excel</b> hoặc <b>In</b>."]}],
  l:["Lần sau mở lại, phần mềm nhớ đúng những cột đã chọn. Muốn về như ban đầu thì bấm <b>Theo gợi ý</b>."]},
 {k:"inho",t:"In phiếu hộ, in toàn bộ sổ",m:"Mỗi hộ in thành một trang A4, có đủ thành viên và thông tin chung của hộ.",go:["ho","Mở Hộ gia đình"],x:"in phiếu hộ sổ hộ giấy a4 pdf",
  p:[{h:"In một hộ",a:"inho",b:["Chọn hộ ở trang <b>Hộ gia đình</b>.","*Bấm <b>In phiếu hộ</b>, hoặc <b>Phiếu Excel</b> để lấy tệp Excel."]},
   {h:"In cả thôn",b:["Mở trang <b>Nhập, xuất dữ liệu</b>.","Bấm <b>In toàn bộ sổ</b>. Muốn có tệp PDF thì chọn máy in <b>Microsoft Print to PDF</b> trong hộp in."]}],
  l:["Phiếu hộ không in thông tin an ninh, trật tự."]},
 {k:"nhap",t:"Nhập từ Excel",m:"Đã có danh sách trên Excel thì chép vào tệp mẫu rồi nhập một lần.",go:["io","Mở Nhập, xuất dữ liệu"],x:"nhập excel file mẫu thay toàn bộ thêm vào",
  p:[{a:"nhap",b:["*Bấm <b>Tải file mẫu trống</b>, chép danh sách vào đúng cột. Ngày ghi dạng 31/12/2000.","*Bấm <b>Chọn file Excel</b>, chọn tệp vừa làm.","Phần mềm báo đọc được bao nhiêu người. Chọn <b>Thêm vào</b> để giữ người đang có, hoặc <b>Thay toàn bộ</b> để dùng tệp này thay sổ cũ.","Mở <b>Việc cần làm → Rà soát dữ liệu</b> để sửa những dòng thiếu, sai."]}],
  l:["<b>Thay toàn bộ</b> sẽ bỏ hết số liệu đang có. Hãy {saoluu|sao lưu} trước khi bấm."]},
 {k:"xltd",t:"Tự cập nhật tệp Excel",m:"Chọn một tệp Excel trên máy, phần mềm tự ghi sổ mới nhất vào đó.",go:["io","Mở Nhập, xuất dữ liệu"],x:"tự động cập nhật excel liên kết file",
  p:[{a:"xltd",b:["Mở trang <b>Nhập, xuất dữ liệu</b>.","*Bấm <b>Chọn nơi lưu file Excel</b>, đặt tên và chọn thư mục.","Từ đó cứ sửa xong, nghỉ tay khoảng 15 giây là tệp được ghi lại."]}],
  l:["Đang mở tệp đó bằng Excel thì phần mềm không ghi được. Đóng Excel lại rồi bấm <b>Ghi ngay</b>.","Tệp này chỉ để xem và gửi đi. Sửa trong tệp không làm đổi sổ."]}]],
["Giữ dữ liệu an toàn",[
 {k:"saoluu",t:"Sao lưu dữ liệu, sao lưu ảnh",m:"Mỗi tháng nên sao lưu một lần ra USB, đề phòng máy hỏng.",go:["io","Mở Nhập, xuất dữ liệu"],x:"sao lưu backup usb hỏng máy mất dữ liệu",
  p:[{h:"Sao lưu sổ và thu, chi",b:["Bấm menu <b>Tệp</b> ở góc trên bên trái cửa sổ.","Chọn <b>Sao lưu dữ liệu ra tệp</b>.","Chọn USB hoặc thư mục an toàn, bấm <b>Lưu</b>."]},
   {h:"Sao lưu ảnh",a:"saoluu",b:["Mở trang <b>Nhập, xuất dữ liệu</b>.","*Bấm <b>Sao lưu ảnh</b>. Ảnh không nằm trong tệp sao lưu ở trên."]}],
  l:["Phần mềm tự giữ bản sao mỗi ngày ngay trên máy. Máy hỏng thì bản đó cũng mất, nên vẫn cần sao lưu ra USB.","Tệp sao lưu có thông tin của bà con, không gửi vào nhóm chung."]},
 {k:"khoiphuc",t:"Khôi phục khi lỡ tay",m:"Lấy lại sổ của một ngày trước đó.",x:"khôi phục phục hồi lấy lại xóa nhầm mất dữ liệu",
  p:[{b:["Bấm menu <b>Tệp</b> ở góc trên bên trái cửa sổ, chọn <b>Khôi phục từ bản sao lưu</b>.","Chọn tệp có ngày cần lấy lại, ví dụ tệp tên <b>data_2027-01-02</b>. Cũng chọn được tệp đã sao lưu ra USB.","Bấm <b>Khôi phục</b>."]}],
  l:["Toàn bộ sổ trở về như ngày đó, những gì nhập sau ngày đó không còn. Phần mềm tự cất một bản sổ hiện tại trước khi thay.","Ảnh không thay đổi khi khôi phục."]},
 {k:"maymoi",t:"Chuyển sang máy tính khác",m:"Mang được cả sổ, thu chi, mã kích hoạt và ảnh.",go:["io","Mở Nhập, xuất dữ liệu"],x:"máy mới đổi máy cài lại windows chuyển dữ liệu",
  p:[{h:"Ở máy cũ",b:["Bấm menu <b>Tệp</b>, chọn <b>Sao lưu dữ liệu ra tệp</b>, lưu vào USB.","Mở trang <b>Nhập, xuất dữ liệu</b>, bấm <b>Sao lưu ảnh</b>, lưu vào USB."]},
   {h:"Ở máy mới",b:["Cài phần mềm, mở lên.","Bấm menu <b>Tệp</b>, chọn <b>Khôi phục từ bản sao lưu</b>, chọn tệp trên USB.","Mở trang <b>Nhập, xuất dữ liệu</b>, bấm <b>Khôi phục ảnh</b>, chọn tệp ảnh."]}],
  l:["Từ đó chỉ nhập ở một máy. Hai máy cùng nhập thì số liệu hai bên sẽ khác nhau."]},
 {k:"nhatky",t:"Nhật ký chỉnh sửa",m:"Xem lại đã sửa gì, sửa lúc nào, trước khi sửa ghi ra sao.",go:["log","Mở Nhật ký"],x:"nhật ký lịch sử ai sửa thay đổi",
  p:[{a:"nhatky",b:["*Bấm <b>Cài đặt</b>, chọn thẻ <b>Nhật ký chỉnh sửa</b>.","*Lần sửa mới nhất ở trên cùng. Cột cuối ghi số liệu cũ và số liệu mới."]}]}]],
["Hỏi, đáp",[
 {k:"hoi",t:"Câu hỏi thường gặp",m:"Không thấy câu cần hỏi thì nhắn nhóm Zalo ở trang Liên hệ hỗ trợ.",go:["lh","Mở Liên hệ hỗ trợ"],x:"lỗi không được tại sao hỏi",
  hoi:[["Phần mềm có cần Internet không?","Không. Chỉ cần Internet lúc tải bộ cài và khi mở nhóm Zalo."],
   ["Cài bản mới có mất dữ liệu không?","Không. Vẫn nên {saoluu|sao lưu} trước, sau đó cài đè lên bản cũ."],
   ["Vì sao không thêm, không sửa được nữa?","Sổ đã quá 100 hộ mà chưa có mã, hoặc mã kích hoạt hết hạn. Xem mục {kh|Nhập mã kích hoạt}."],
   ["Có sửa được mã hộ không?","Không. Mã hộ tự cấp để không trùng nhau. Mã cũ chưa đúng mẫu thì vào <b>Cài đặt</b>, bấm <b>Chuẩn hóa mã hộ</b>."],
   ["Vì sao số hộ ít hơn số hộ thấy trong danh sách?","Hộ đã chuyển đi và hộ không còn người vẫn nằm cuối danh sách để tra cứu, nhưng không tính vào số hộ của thôn."],
   ["Tuổi trong sổ khác tuổi thật?","Có người chỉ ghi năm sinh thì tuổi tính theo năm. Ghi đủ ngày, tháng, năm sinh để tính đúng."],
   ["Ảnh, số định danh của bà con có bị gửi đi không?","Không. Mọi thứ nằm trên máy tính này. Chỉ rời khỏi máy khi chính người dùng xuất tệp rồi gửi đi."],
   ["Lỡ bấm Lưu khi sửa sai thì làm sao?","Mở {nhatky|Nhật ký chỉnh sửa} xem số liệu cũ rồi sửa lại. Sai nhiều thì {khoiphuc|khôi phục} sổ của ngày trước."]]}]]];
const HDL=HDN.flatMap(([g,L])=>L.map(x=>({...x,g}))),HDS={k:"mo",q:""};
const hdChu=s=>s.replace(/\{(\w+)\|([^}]+)\}/g,(_,k,t)=>`<a href="#" data-act="hd" data-k="${k}">${t}</a>`);
const hdTho=s=>s.replace(/<[^>]+>/g,"").replace(/\{\w+\|([^}]+)\}/g,"$1").replace(/^\*/,"");
// Chữ dùng để tìm của mỗi mục: tên mục, từ khóa tính trước; nội dung tính sau
const hdTim=q=>{q=norm(q);if(!q)return null;const W=q.split(" "),co=s=>W.every(w=>s.includes(w));
  return HDL.map(x=>{if(!x.s1){x.s1=norm(x.t);x.s2=norm(x.x||"");x.s3=norm([x.m,...(x.p||[]).flatMap(p=>[p.h||"",...p.b]),...(x.l||[]),...(x.bang||[]).flat(),...(x.hoi||[]).flat()].map(hdTho).join(" "))}
    return[co(x.s1)?0:co(x.s1+" "+x.s2)?1:co(x.s1+" "+x.s2+" "+x.s3)?2:9,x]}).filter(x=>x[0]<9).sort((a,b)=>a[0]-b[0]).map(x=>x[1])};
function hdMenu(){const R=hdTim(HDS.q),n=x=>`<button type="button" data-act="hd" data-k="${x.k}" aria-current="${x.k===HDS.k}">${esc(x.t)}</button>`;
  if(R)return R.length?`<div class="hdg">${R.length} mục tìm thấy</div>${R.map(n).join("")}`:`<p class="small muted hdko">Không thấy mục nào. Thử từ ngắn hơn, ví dụ “tách”, “in”, “sao lưu”.</p>`;
  return HDN.map(([g,L])=>`<div class="hdg">${g}</div>${L.map(n).join("")}`).join("")}
function hdBai(){const i=HDL.findIndex(x=>x.k===HDS.k),x=HDL[i],tr=HDL[i-1],sa=HDL[i+1];
  return `<div class="hdgr">${esc(x.g)}</div><h2>${esc(x.t)}</h2><p class="hdm">${hdChu(x.m)}</p>`
   +(x.p||[]).map(p=>`<section>${p.h?`<h3>${esc(p.h)}</h3>`:""}<ol class="hdb">${p.b.map(b=>`<li${b[0]==="*"?' class="so"':""}><span>${hdChu(b.replace(/^\*/,""))}</span></li>`).join("")}</ol>${p.a?`<button type="button" class="hda" data-act="hdanh" title="Bấm để xem ảnh lớn"><img src="huongdan/${p.a}.webp" srcset="huongdan/${p.a}.webp 1.6x" alt="Ảnh minh họa: ${esc(x.t)}" loading="lazy" onerror="this.parentNode.remove()"></button>`:""}</section>`).join("")
   +(x.bang?`<div class="hdt">${x.bang.map(([r,t,m])=>`<button type="button" data-act="go" data-r="${r}"><b>${esc(t)}</b><span>${esc(m)}</span></button>`).join("")}</div>`:"")
   +(x.hoi?x.hoi.map(([h,d])=>`<details class="hdq"><summary>${esc(h)}</summary><p>${hdChu(d)}</p></details>`).join(""):"")
   +(x.l?`<div class="hdn"><b>Lưu ý</b><ul>${x.l.map(l=>`<li>${hdChu(l)}</li>`).join("")}</ul></div>`:"")
   +(x.go?`<button type="button" class="btn primary" data-act="go" data-r="${x.go[0]}">${esc(x.go[1])}</button>`:"")
   +`<div class="hdd">${tr?`<button type="button" class="btn sm" data-act="hd" data-k="${tr.k}">‹ ${esc(tr.t)}</button>`:"<i></i>"}${sa?`<button type="button" class="btn sm" data-act="hd" data-k="${sa.k}">${esc(sa.t)} ›</button>`:""}</div>`}
function vHD(){return `<div class="hd"><nav class="hdl" aria-label="Các mục hướng dẫn"><input type="search" id="hdq" value="${esc(HDS.q)}" placeholder="Tìm: tách hộ, in, sao lưu…" aria-label="Tìm trong hướng dẫn"><div id="hdl">${hdMenu()}</div></nav><article class="card hdx" id="hdx">${hdBai()}</article></div>`}
// Mở một mục: từ trang khác thì chuyển sang trang Hướng dẫn, đang ở trang Hướng dẫn thì chỉ thay phần nội dung
function hdMo(k){if(!HDL.some(x=>x.k===k))return;HDS.k=k;if(route!=="hd"){HDS.q="";go("hd");return}
  document.getElementById("hdx").innerHTML=hdBai();document.getElementById("hdl").innerHTML=hdMenu();if(innerWidth>780)document.getElementById("main").scrollTo(0,0);else document.getElementById("hdx").scrollIntoView();
  const c=document.querySelector('#hdl [aria-current="true"]');if(c)c.scrollIntoView({block:"nearest"})}
