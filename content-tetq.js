// Bài tập cho 10 truyện Tết: mỗi truyện 8 câu, 8 dạng. Đáp án đúng luôn đứng đầu; trang tự xáo khi hiển thị.
Object.assign(EX, (() => {
  const M = (pairs, e) => ({ k: "match", q: "Ghép cụm từ với nghĩa", pairs, e }), C = (p, g, e) => ({ k: "cloze", p, g, e });
  const E = (s, w, fix, e) => ({ k: "err", s, i: s.split(" ").findIndex(x => x.replace(/[.,?!]/g, "") === w), fix, e });
  const W = (q, root, a, e) => ({ k: "wf", q, root, a: [].concat(a), e }), K = (s1, key, q, a, e) => ({ k: "kwt", s1, key, q, a: [].concat(a), e });
  const R = (say, o, e) => ({ k: "reply", say, o, e }), O = (s, vi, e, alt) => ({ k: "order", s, vi, e, alt }), L = (say, q, o, e) => ({ k: "listen", say, q, o, e }), D = (say, e) => ({ k: "dict", say, e });
  return {
tet_leave: [
  M([["take a day off", "xin nghỉ một ngày"], ["cover for someone", "làm thay ai"], ["work from home", "làm việc từ nhà"], ["out of office", "đang nghỉ, không ở văn phòng"]], "Out of office còn là tên của thư trả lời tự động, viết tắt là OOO."),
  C("I'd like ___ next Monday off. Dale has agreed to ___ for me, and I'll leave him clear ___.", [["to take", "taking", "take"], ["cover", "discover", "recover"], ["notes", "note", "noted"]], "I'd like to + động từ. Cover for: làm thay."),
  E("I'd like to take five extra day off.", "day", "days", "Sau five là danh từ số nhiều: five extra days."),
  R("Who's covering for you?", ["Dale is. I'll send him my notes.", "I'm covered in rain.", "The cover is blue.", "For five days."], "Trả lời thẳng tên người, rồi nói cách bàn giao."),
  W("Please leave ___ notes for the team, so nobody has to call you.", "CLEAR", ["clear"], "Trước danh từ notes cần tính từ: clear. Trạng từ là clearly."),
  O("Could I work from home for a few days?", "Em làm việc từ nhà vài ngày được không ạ?", "Could I + động từ nguyên mẫu: xin phép lịch sự."),
  L("Hi, this is Mangoo. I'm out of the office from January thirtieth to February ninth. For anything urgent, please email Dale. I'll reply to everything else on the tenth.", "Việc gấp thì làm gì?", ["Gửi email cho Dale", "Gọi cho Mangoo", "Đợi tới ngày 30", "Trả lời thư ngày mùng 9"], "Urgent /ˈɝːdʒənt/: gấp."),
  D("How many days do you need?", "How many + danh từ số nhiều.")],
tet_bus: [
  M([["hometown", "quê nhà"], ["starving", "đói cồn cào"], ["snore", "ngáy"], ["get some sleep", "ngủ một chút"]], "Hometown viết liền. Người Mỹ hỏi: Where's your hometown?"),
  C("It ___ about eight hours to get there. Ben said he'd rather ___ on the bus, but he was ___ all night.", [["takes", "spends", "lasts for"], ["stay", "to stay", "staying"], ["snoring", "snored", "snore"]], "It takes + thời gian + to + động từ."),
  E("How long does it takes to get there?", "takes", "take", "Sau does, động từ về nguyên mẫu."),
  R("What's that smell? It's amazing!", ["Those are coffee flowers.", "I smell with my nose.", "It's nine o'clock.", "Yes, it smells yesterday."], "Trả lời đúng vật tạo ra mùi thơm."),
  K("I want to sleep more than I want to eat.", "RATHER", "I'd ___ than eat.", ["rather sleep"], "Would rather + động từ + than + động từ."),
  O("Welcome to my hometown!", "Chào mừng tới quê mình!", "Welcome to + nơi chốn."),
  L("Good evening, everyone. The trip takes about eight hours. We'll stop once, at three o'clock, for twenty minutes. Please be back on the bus on time.", "Xe dừng bao lâu?", ["20 phút", "8 tiếng", "3 tiếng", "12 phút"], "Twenty và twelve bắt đầu giống nhau, nghe kỹ âm cuối."),
  D("What do they have?", "Câu hỏi quán có món gì, rất tự nhiên.")],
tet_carp: [
  M([["heaven", "thiên đình, trời"], ["need a ride", "cần người chở"], ["passenger", "hành khách"], ["luggage", "hành lý"]], "Luggage không đếm được: a lot of luggage, không nói luggages."),
  C("Bin wants to ___ the fish. If it ___ back, he can keep it. But the gods have a lot of ___.", [["keep", "keeping", "kept"], ["comes", "will come", "came"], ["luggage", "luggages", "a luggage"]], "Câu điều kiện loại 1: If + hiện tại đơn."),
  E("If he will come back, can I keep him?", "will", "bỏ will: if he comes back", "Không dùng will ngay sau if."),
  R("Can we keep him? Please?", ["Let's ask Grandma first.", "He keeps five o'clock.", "Yes, he is a keep.", "I kept the door."], "Let's ask ... first: hoãn trả lời mà không làm em buồn."),
  W("Please drive ___ on your way home.", "SAFE", "safely", "Bổ nghĩa cho động từ drive cần trạng từ: safely."),
  O("Maybe he's waiting for a passenger.", "Chắc nó đang đợi khách.", "Wait for + người."),
  L("The Kitchen Gods live with the family all year. A week before Tet, they fly to heaven and tell a story about the house. So this week, everybody is very, very nice.", "Vì sao tuần này ai cũng ngoan?", ["Vì ông Táo sắp kể chuyện trong nhà", "Vì được nghỉ học", "Vì có khách tới nhà", "Vì mới mua cá"], "So: vì vậy, chỉ kết quả."),
  D("How do they get there?", "Get there: tới nơi đó. Get ở đây nghĩa là đi tới.")],
tet_clean: [
  M([["sweep the floor", "quét nhà"], ["wipe the windows", "lau cửa sổ"], ["throw away", "vứt đi"], ["change your mind", "đổi ý"]], "Throw away tách được: throw it away, không nói throw away it."),
  C("Mom told Dad to throw the box ___, but he said he ___ need it one day. He never changes his ___.", [["away", "off", "over"], ["might", "must to", "is"], ["mind", "head", "brain"]], "Might: có thể, chưa chắc."),
  E("Can we finally throw away it?", "away", "throw it away", "Với đại từ it, them phải đặt ở giữa: throw it away."),
  R("Is the floor clean yet?", ["Not yet. Give me five minutes.", "Yes, it's on the ceiling.", "I clean yesterday tomorrow.", "The floor is a broom."], "Not yet: chưa, trả lời ngắn cho câu hỏi có yet."),
  K("Nobody uses these phones now, but they did before.", "ANYMORE", "Nobody ___.", ["uses these phones anymore", "uses them anymore"], "Anymore đứng cuối câu phủ định: không còn nữa."),
  O("Let me just look inside first.", "Để tôi ngó bên trong cái đã.", "Let me + động từ nguyên mẫu."),
  L("Okay, here's the plan. Dad, wipe the windows. Bin, put your toys away. Mangoo, please sweep the yard. And nobody opens that box!", "Mangoo làm gì?", ["Quét sân", "Lau cửa sổ", "Cất đồ chơi", "Mở cái thùng"], "Sweep the yard: quét sân. Yard là sân quanh nhà."),
  D("You said that ten years ago.", "Ago đi với quá khứ đơn: said.")],
tet_market: [
  M([["bloom", "nở hoa"], ["bargain", "trả giá"], ["throw in", "tặng kèm"], ["in time", "kịp lúc"]], "In time: kịp. On time: đúng giờ."),
  C("Will the tree bloom ___ time for Tet? The seller lowered the price and ___ in an orchid. Mangoo drives a ___ bargain.", [["in", "at", "for"], ["threw", "throw", "thrown"], ["hard", "hardly", "heavy"]], "Drive a hard bargain: trả giá rất cứng."),
  E("Will it blooms in time for Tet?", "blooms", "bloom", "Sau will là động từ nguyên mẫu."),
  R("Two million. It's a very special tree.", ["Is that the best you can do?", "I'm two million years old.", "Yes, I do my best.", "It's a tree."], "Hỏi giảm giá mà vẫn lịch sự."),
  W("Dad is terrible at ___, so he always pays too much.", "BARGAIN", "bargaining", "Sau giới từ at dùng V-ing."),
  O("I can't see where I'm going!", "Tôi không thấy đường đi!", "Sau where giữ trật tự câu kể: where I'm going."),
  L("This small one is eight hundred thousand. The big one is two million, but if you buy it today, I'll throw in the pot and bring it to your house.", "Mua cây lớn hôm nay được gì thêm?", ["Chậu và giao tận nhà", "Một cây nhỏ", "Giảm 800 ngàn", "Một chậu lan"], "I'll throw in the pot: tặng kèm cái chậu."),
  D("Could you throw in an orchid?", "Throw in an nghe dính liền: throw-i-nan.")],
tet_feast: [
  M([["share", "chia sẻ"], ["shape", "hình dạng"], ["now I get it", "giờ tôi hiểu rồi"], ["dessert", "món tráng miệng"]], "Get ở đây nghĩa là hiểu: I don't get it."),
  C("I've ___ more places than ever this year. I'm not afraid ___ English ___.", [["seen", "saw", "see"], ["to speak", "speaking to", "speak"], ["anymore", "no more", "yet"]], "Hiện tại hoàn thành: have + quá khứ phân từ."),
  E("I have learn to eat chili.", "learn", "learned", "Have + quá khứ phân từ: learned."),
  R("Tell us one good thing about this year.", ["I made some great friends.", "This year is thing.", "Good, thank you, and you?", "One year has twelve."], "Kể một việc cụ thể, dùng quá khứ đơn hoặc hiện tại hoàn thành."),
  K("I was afraid of flying before, but now I'm not.", "ANYMORE", "I'm not ___.", ["afraid of flying anymore"], "Not ... anymore: không còn ... nữa."),
  O("What do you call a sleeping bull?", "Con bò mộng đang ngủ gọi là gì?", "What do you call...? là cách mở đầu nhiều câu đố vui tiếng Anh. Đáp án: a bulldozer, vì doze là ngủ gật."),
  L("My good thing is a small one. In March, I got lost in the rain, and a stranger gave me her umbrella. I still have it. I think about her a lot.", "Người lạ đã làm gì?", ["Cho mượn cây dù của mình", "Chỉ đường về nhà", "Gọi xe giúp", "Đi lạc cùng"], "Stranger: người lạ. Umbrella: cây dù."),
  D("Now I get it!", "Nghe nối: ge-dit. Người Mỹ đọc t giữa hai nguyên âm gần như d.")],
tet_eve: [
  M([["stay up", "thức khuya"], ["fall asleep", "ngủ thiếp đi"], ["count down", "đếm ngược"], ["make a wish", "ước một điều"]], "Quá khứ của fall asleep là fell asleep."),
  C("Bin wanted to stay ___ until midnight, but he ___ asleep at ten. We ___ him up for the fireworks.", [["up", "on", "awake up"], ["fell", "felt", "falls"], ["woke", "wake", "awake"]], "Wake, woke, woken. Đừng nhầm fell (fall) với felt (feel)."),
  E("Let him to sleep.", "to", "bỏ to: Let him sleep", "Let + người + động từ nguyên mẫu, không có to."),
  R("Should we wake him up?", ["Yes, he'd never forgive us.", "He is a wake.", "No, he wakes on the table.", "I'm fine, thanks."], "Trả lời kèm lý do nghe tự nhiên hơn chỉ Yes hoặc No."),
  W("The fireworks were very ___ this year.", "COLOR", ["colorful", "colourful"], "Color + ful: nhiều màu sắc."),
  O("I'm going to stay up until midnight!", "Mình sẽ thức tới nửa đêm!", "Be going to + động từ: dự định. Until: cho tới."),
  L("Okay, listen, everyone. The fireworks start at midnight, and they last fifteen minutes. The best place to watch is the front yard. Bin, please put on a jacket.", "Pháo hoa kéo dài bao lâu?", ["15 phút", "50 phút", "Tới nửa đêm", "5 phút"], "Fifteen nhấn âm sau, fifty nhấn âm đầu."),
  D("Happy New Year, everyone!", "Không có mạo từ a trong lời chúc này.")],
tet_first: [
  M([["custom", "phong tục"], ["guest", "khách"], ["bring luck", "mang lại may mắn"], ["on his way", "đang trên đường tới"]], "Custom: phong tục. Customer: khách hàng. Customs: hải quan."),
  C("In Vietnam, the first guest ___ the year's luck. Ben has been outside ___ six o'clock, and he's ___ waiting.", [["brings", "bring", "is bring"], ["since", "for", "from"], ["still", "yet", "already been"]], "Since + mốc thời gian, for + khoảng thời gian."),
  E("He's been here for six o'clock.", "for", "since", "Six o'clock là mốc thời gian nên dùng since."),
  R("Stop! Don't come in yet!", ["Oh, sorry! What did I do?", "Yes, I come from yet.", "I stopped smoking.", "Come in, please."], "Xin lỗi trước, rồi hỏi mình đã làm gì."),
  K("I arrived at six, and I'm still here now at nine.", "FOR", "I've been here ___ hours.", ["for three"], "For + khoảng thời gian: for three hours."),
  O("What year were you born?", "Bạn sinh năm nào?", "Be born luôn ở dạng bị động: were you born.", ["You were born what year?"]),
  L("If you visit a friend on the first day, call before you go. Some families have already chosen their first guest. If they say come at ten, please don't come at nine.", "Nên làm gì trước khi tới?", ["Gọi điện hỏi trước", "Mang theo ghế", "Tới sớm một tiếng", "Chọn thêm khách"], "Call before you go: gọi trước khi đi."),
  D("Then I'll wait out here.", "I'll đọc nhẹ, gần như all.")],
tet_aunt: [
  M([["be seeing someone", "đang hẹn hò"], ["get married", "kết hôn"], ["personal question", "câu hỏi riêng tư"], ["in a hurry", "đang vội"]], "Are you seeing anyone? không phải hỏi bạn đang nhìn thấy ai."),
  C("When are you ___ married? You'll be the first ___, I promise. I'm really not ___ a hurry.", [["getting", "get", "going"], ["to know", "know", "knowing"], ["in", "on", "at"]], "Get married; the first to + động từ; in a hurry."),
  E("When are you getting marry?", "marry", "married", "Get married: kết hôn."),
  R("How much do you make these days?", ["Enough to buy you a coffee!", "I make a cake these days.", "Yes, I make much.", "It's Tuesday."], "Enough to + động từ: đùa nhẹ để né câu hỏi lương."),
  W("That's a very ___ question, Auntie!", "PERSON", "personal", "Personal: riêng tư, cá nhân. Đừng nhầm với personnel: nhân sự."),
  O("Enough about me. How was your trip?", "Chuyện tôi đủ rồi. Chuyến đi của bạn sao?", "Hỏi ngược lại là cách đổi chủ đề lịch sự."),
  L("Here's a little trick. When someone asks something too personal, smile, give a short answer, and ask them about their garden. People love to talk about their gardens.", "Mẹo ở đây là gì?", ["Cười, đáp ngắn rồi hỏi ngược lại", "Đi ra vườn", "Không trả lời", "Kể thật hết"], "Trick ở đây nghĩa là mẹo."),
  D("Are you seeing anyone?", "Câu hỏi có đang hẹn hò ai không.")],
tet_road: [
  M([["twice as heavy", "nặng gấp đôi"], ["for the road", "để đi đường"], ["miss someone", "nhớ ai"], ["save a seat", "giữ chỗ"]], "Miss còn nghĩa là lỡ: miss the bus."),
  C("My suitcase is ___ as heavy as before. I wish I ___ stay longer, but I'll be back ___ you miss me.", [["twice", "two", "second"], ["could", "can", "will"], ["before", "after that", "until"]], "Twice as + tính từ + as: gấp đôi."),
  E("I wish I can stay a little longer.", "can", "could", "Sau wish lùi một thì: could."),
  R("Too late. I miss you already.", ["Then I'll call you every Sunday!", "I missed the bus, sorry.", "You are late for work.", "Already is Sunday."], "Hứa một việc cụ thể thay vì chỉ nói Me, too."),
  K("The old bag weighs five kilos. The new bag weighs ten kilos.", "TWICE", "The new bag is ___ the old one.", ["twice as heavy as"], "Twice as heavy as: nặng gấp đôi."),
  O("I packed a little food for the road.", "Mẹ gói chút đồ ăn đi đường.", "A little + danh từ không đếm được."),
  L("The noodles are on top. Eat those first. The fish sauce is in three bags, so it won't leak. And there's a letter from Grandma at the bottom. Open it when you see the sea.", "Khi nào thì mở thư của bà?", ["Khi thấy biển", "Khi ăn mì", "Khi tới nhà", "Khi vali bị ướt"], "At the bottom: dưới đáy. Leak: rỉ ra."),
  D("Why does your bag smell like fish sauce?", "Smell like + danh từ: có mùi như.")]
  };
})());
