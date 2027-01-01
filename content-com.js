// Món 25 của Around the Table: bánh cốm Hà Nội. Mangoo và Ben ghé mua ngay trước chuyến xe đi Sa Pa. Nạp sau content-food2.js và content-foodq2.js.
EAT.push(
{ id: "banhcom", dish: "Bánh cốm", t: "Hai hộp mang đi Sa Pa", en: "Two Boxes for the Road", lv: "A2", fact: "Phố Hàng Than ở Hà Nội nổi tiếng với bánh cốm. Người Hà Nội hay chọn bánh này cho lễ ăn hỏi, nên hộp bánh thường buộc dây đỏ.", p: [
  v("comshop", [["Mangoo", 112, "point", "talk", "", { fit: 2 }], ["Ben", 288, "face", "oh"]], [], ["Just before the bus to Sa Pa, Mangoo stops at a little shop in Hanoi.", "Ngay trước chuyến xe đi Sa Pa, Mangoo ghé vào một tiệm nhỏ ở Hà Nội."], [["Ben", "Our bus leaves in an hour!", "Một tiếng nữa là xe chạy rồi!"], ["Mangoo", "Relax. This will take two minutes.", "Bình tĩnh. Chỉ mất hai phút thôi."]],
    "Two travelers are in a cake shop. There are green boxes on the shelves behind them. One of them is pointing at the cakes, and the other looks worried about the time.", ["travelers", "cake shop", "green boxes", "shelves", "worried"]),
  v("comshop", [["Hoa", 112, "point", "smile"], ["Mangoo", 288, "think", "smile", "", { fit: 2 }]], "d_banhcom", ["The cakes are green, square, and still soft.", "Bánh màu xanh, hình vuông, và vẫn còn mềm."], [["Hoa", "We made these this morning. How many?", "Bánh mới làm sáng nay. Lấy mấy hộp?"]],
    "There is a plate of green square cakes on the table. One of them is cut, so you can see the yellow filling. The shopkeeper is pointing at them and waiting for an answer.", ["green square cakes", "cut", "yellow filling", "shopkeeper", "waiting for"],
    { who: "Mangoo", q: "Mangoo trả lời thế nào? Câu bạn chọn sẽ đổi phần sau của truyện.", o: [["Two boxes to go, please.", "Cho mình hai hộp mang đi.", "To go: mua mang đi. Người Anh hay nói to take away."], ["Could I try one first, please?", "Cho mình thử một cái trước được không?", "Could I try...?: xin nếm thử hoặc mặc thử, lịch sự."]] })],
  e: { a: [
    v("comshop", [["Hoa", 112, "hip", "grin"], ["Ben", 288, "think", "oh"]], "d_banhcom", ["In Hanoi, families often give these cakes at engagement parties.", "Ở Hà Nội, các gia đình hay tặng bánh này trong lễ ăn hỏi."], [["Hoa", "Two boxes! So when is the wedding?", "Hai hộp à! Vậy chừng nào cưới?"], ["Ben", "What wedding? We're going hiking.", "Cưới gì ạ? Tụi em đi leo núi mà."]],
      "The shopkeeper is joking about a wedding. Ben has his hand on his chin and looks surprised. He didn't know that people give these cakes at engagement parties.", ["joking", "wedding", "hand on his chin", "surprised", "engagement parties"]),
    v("nightbus", [["Mangoo", 112, "hip", "grin", "", { fit: 2 }], ["Ben", 288, "hold", "smile", "combox"]], [], ["An hour later, on the bus, one box is already open.", "Một tiếng sau, trên xe, một hộp đã được mở."], [["Ben", "I was only checking the cakes.", "Mình chỉ kiểm tra bánh thôi mà."], ["Mangoo", "You checked four of them.", "Bạn kiểm tra tận bốn cái."]],
      "It is dark outside the bus. Ben is holding a green box with a red string. He has already eaten four cakes, and his friend thinks it is funny.", ["dark", "holding", "red string", "already eaten", "funny"])],
  b: [
    v("comshop", [["Mangoo", 112, "up", "grin", "", { fit: 2 }], ["Hoa", 288, "point", "talk"]], "d_banhcom", ["One bite, and Mangoo forgets about the bus.", "Cắn một miếng là Mangoo quên luôn chuyến xe."], [["Mangoo", "It's so chewy! What's inside?", "Dẻo quá! Bên trong là gì vậy?"], ["Hoa", "Mung beans, with a little coconut.", "Đậu xanh, thêm chút dừa."]],
      "Mangoo loves the cake and has one hand in the air. The shopkeeper is pointing at the cut cake. She is explaining what is inside.", ["loves", "in the air", "pointing at", "explaining", "inside"]),
    v("comshop", [["Hoa", 112, "wave", "smile"], ["Ben", 288, "up", "grin", "combox"]], [], ["The shopkeeper gives them one last tip before they run for the bus.", "Chủ tiệm dặn thêm một câu trước khi cả hai chạy ra xe."], [["Hoa", "They're best in the first few days.", "Ăn trong vài ngày đầu là ngon nhất."], ["Ben", "A few days? I need ten minutes.", "Vài ngày á? Mình cần mười phút thôi."]],
      "The shopkeeper is waving goodbye. Ben is holding up a green box and smiling. He is going to eat the cakes very soon.", ["waving goodbye", "holding up", "green box", "smiling", "very soon"])] } }
);
COOK.parts.at(-1).en = "My dear cooks, the south has fed you well. But look at the very last page. It is a small cake from Hanoi, the kind you give to someone. So pack light, and leave room for a box.";
COOK.parts.at(-1).vi = "Các đầu bếp thương mến, miền Nam đãi tụi con no rồi nha. Nhưng coi trang cuối cùng đi. Đó là một cái bánh nhỏ của Hà Nội, loại để đem tặng. Vậy thì xếp đồ gọn thôi, chừa chỗ cho một hộp bánh.";
COOK.parts.push({ t: "Quà mang theo", n: "món quà mang theo", from: 24, to: 25, en: "My dear cooks, you have finished my book. A recipe is just a list until someone shares it. So call someone you love, and cook.", vi: "Các đầu bếp thương mến, tụi con đã chép xong sổ của bà. Công thức chỉ là một danh sách, cho tới khi có người cùng ăn. Vậy thì gọi cho người mình thương, rồi vào bếp đi." });
COOK.at.banhcom = { cl: ["Green young rice outside, sweet yellow beans inside.", "Bên ngoài là cốm xanh, bên trong là đậu vàng ngọt."], time: "About 2 hours", g: [["young green rice flakes", "cốm"], ["peeled mung beans", "đậu xanh cà vỏ"], ["sugar", "đường"], ["shredded coconut", "dừa nạo"], ["pomelo flower water", "nước hoa bưởi"]], s: [["Steam the mung beans and mash them.", "Hấp chín đậu xanh rồi tán nhuyễn."], ["Cook the beans with sugar and coconut.", "Sên đậu với đường và dừa nạo."], ["Stir the rice flakes in warm sugar syrup until sticky.", "Đảo cốm với nước đường ấm tới khi dẻo."], ["Wrap the filling and press it into a square.", "Bọc nhân lại rồi ép thành hình vuông."]] };
Object.assign(EX, (() => {
  const M = (pairs, e) => ({ k: "match", q: "Ghép cụm từ với nghĩa", pairs, e }), C = (p, g, e) => ({ k: "cloze", p, g, e });
  const E = (s, w, fix, e) => ({ k: "err", s, i: s.split(" ").findIndex(x => x.replace(/[.,?!]/g, "") === w), fix, e });
  const K = (s1, key, q, a, e) => ({ k: "kwt", s1, key, q, a: [].concat(a), e });
  const R = (say, o, e) => ({ k: "reply", say, o, e }), O = (s, vi, e, alt) => ({ k: "order", s, vi, e, alt }), L = (say, q, o, e) => ({ k: "listen", say, q, o, e }), D = (say, e) => ({ k: "dict", say, e });
  return {
banhcom: [
  M([["filling", "nhân bánh"], ["chewy", "dẻo, dai"], ["shopkeeper", "chủ tiệm"], ["engagement party", "lễ ăn hỏi"]], "Filling cũng là miếng trám răng. Nhìn ngữ cảnh để biết."),
  C("Our bus leaves ___ an hour. We have time ___ one more box, and it only ___ two minutes.", [["in", "after", "since"], ["for", "of", "by"], ["takes", "take", "taking"]], "In an hour: một tiếng nữa. It takes + thời gian: mất bao lâu."),
  E("How many box would you like?", "box", "boxes", "How many + danh từ số nhiều: boxes."),
  R("How many boxes would you like?", ["Two to go, please.", "Yes, I like boxes.", "It's ten dollars.", "They are green."], "Câu hỏi How many cần một con số. To go: mang đi."),
  K("Can I taste one before I buy a box?", "TRY", "Could I ___ first?", ["try one", "try one cake", "try a cake"], "Try ở đây là nếm thử. Với quần áo thì dùng try on."),
  O("Do you have anything smaller than this?", "Chị có loại nào nhỏ hơn cái này không?", "Anything + tính từ so sánh hơn + than."),
  L("These cakes don't have anything in them to keep them fresh. Eat them in two or three days, and don't put them in the fridge, because they get hard.", "Vì sao không nên để bánh trong tủ lạnh?", ["Bánh sẽ bị cứng", "Bánh sẽ đổi màu", "Bánh sẽ quá ngọt", "Hộp sẽ bị ướt"], "Keep something fresh: giữ cho tươi. Get hard: trở nên cứng."),
  D("This will take two minutes.", "Will đọc lướt, nghe gần như this'll.")]
  };
})());
