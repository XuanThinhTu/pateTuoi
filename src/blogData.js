import catDailyImage from './assets/cat-daily.jpg'
import catKittenImage from './assets/cat-kitten.jpg'
import catPickyImage from './assets/cat-picky.jpg'
import catSensitiveImage from './assets/cat-sensitive.jpg'
import heroImage from './assets/hero-pate.jpg'
import lifestyleImage from './assets/lifestyle-pate.jpg'
import sliderCookedImage from './assets/slider-cooked.jpg'
import sliderRawImage from './assets/slider-raw.jpg'
import whyFreshHeroImage from './assets/why-fresh-hero.jpg'

export const blogCategories = [
  'Tất cả',
  'Dinh dưỡng',
  'Mèo kén ăn',
  'Mèo con',
  'Sức khỏe & Tiêu hóa',
  'Cách bảo quản',
  'Chuyện Bếp Nhỏ',
]

export const blogArticles = [
  {
    slug: 'rau-cu-nao-tot-cho-meo-trong-pate-tuoi',
    category: 'Dinh dưỡng',
    title: 'Những loại rau củ nào an toàn và tốt cho mèo trong pate tươi?',
    excerpt:
      'Mèo là loài ăn thịt thuần túy, nhưng một lượng nhỏ bí đỏ, cà rốt hay rau bina nấu chín mềm lại là trợ thủ tuyệt vời cho hệ tiêu hóa và búi lông.',
    date: '22/11/2026',
    updatedAt: '25/11/2026',
    readTime: '3 phút đọc',
    image: sliderRawImage,
    imageAlt: 'Nguyên liệu thịt gà tươi cùng bí đỏ, cà rốt và rau bina trong bát sứ',
    sections: [
      {
        heading: 'Vì sao pate tươi cho mèo vẫn cần một tỉ lệ nhỏ rau củ?',
        paragraphs: [
          'Dù phần lớn khẩu phần của mèo bắt buộc phải đến từ đạm động vật (gà, cá hồi, thịt bò, nội tạng sạch), việc bổ sung khoảng 8–12% rau củ hấp chín nhuyễn giúp cung cấp chất xơ hòa tan tự nhiên.',
          'Chất xơ nhẹ giúp hỗ trợ nhu động ruột ổn định, hạn chế tình trạng táo bón và giúp đẩy búi lông ra ngoài dễ dàng hơn, đặc biệt với các bé mèo nuôi trong nhà ít vận động.',
        ],
      },
      {
        heading: '3 loại rau củ "vàng" thường có mặt trong bếp của Bếp Nhỏ',
        list: [
          'Bí đỏ hấp chín: Ngọt dịu tự nhiên, giàu chất xơ mềm và beta-carotene giúp êm bụng, rất hợp với bé mèo hay bị phân mềm hoặc táo bón nhẹ.',
          'Cà rốt băm mịn nấu mềm: Cung cấp vitamin A dạng tự nhiên và tạo độ ẩm nhẹ cho hỗn hợp pate mà không lấn át mùi thịt.',
          'Rau bina (cải bó xôi) lượng nhỏ: Bổ sung khoáng chất và chất chống oxy hóa nhẹ khi phối cùng cá hồi giàu Omega-3.',
        ],
      },
      {
        heading: 'Những thực phẩm tuyệt đối không dùng cho mèo',
        paragraphs: [
          'Hành tây, tỏi, hẹ, nho, socola và gia vị mặn của người đều có hại cho mèo. Khi tự nấu hoặc chọn mua pate tươi, bạn hãy luôn kiểm tra bảng thành phần minh bạch và không nêm muối, đường hay bột ngọt.',
        ],
      },
    ],
  },
  {
    slug: 'cach-chuyen-tu-hat-kho-sang-pate-tuoi-trong-7-ngay',
    category: 'Sức khỏe & Tiêu hóa',
    title: 'Lộ trình 7 ngày chuyển từ hạt khô sang pate tươi không làm mèo đau bụng',
    excerpt:
      'Đổi thức ăn đột ngột rất dễ khiến bé mèo bỏ bữa hoặc rối loạn tiêu hóa. Áp dụng công thức trộn tăng dần trong 7 ngày giúp bé làm quen nhẹ nhàng.',
    date: '19/11/2026',
    updatedAt: '24/11/2026',
    readTime: '4 phút đọc',
    image: catSensitiveImage,
    imageAlt: 'Bé mèo tai cụp ngồi thoải mái bên chiếc bát ăn sạch bóng',
    sections: [
      {
        heading: 'Tại sao không nên đổi 100% pate tươi ngay từ ngày đầu?',
        paragraphs: [
          'Hệ vi sinh đường ruột của mèo rất quen với loại thức ăn bé đang ăn hằng ngày. Khi chuyển đột ngột từ hạt khô ít ẩm sang pate tươi giàu đạm và nước, bụng bé có thể chưa kịp thích nghi dẫn đến đi phân mềm trong 1–2 ngày đầu.',
        ],
      },
      {
        heading: 'Tỉ lệ trộn chuẩn theo từng mốc ngày',
        list: [
          'Ngày 1 – 2: 25% pate tươi + 75% thức ăn cũ (nên hâm ấm nhẹ pate để dậy mùi thịt thơm).',
          'Ngày 3 – 4: 50% pate tươi + 50% thức ăn cũ, theo dõi phân và độ hào hứng của bé.',
          'Ngày 5 – 6: 75% pate tươi + 25% thức ăn cũ.',
          'Ngày 7 trở đi: 100% pate tươi chia làm 2–3 bữa nhỏ trong ngày.',
        ],
      },
      {
        heading: 'Mẹo nhỏ cho bé mèo quá quen ăn hạt',
        paragraphs: [
          'Nếu bé chỉ ngửi mà chưa chịu ăn trong ngày đầu, bạn có thể rắc vài hạt cũ nghiền nhỏ lên mặt pate hoặc bôi một chấm pate ấm lên mép bát để bé nếm thử vị thịt thật trước.',
        ],
      },
    ],
  },
  {
    slug: '5-meo-xu-ly-meo-ken-an-bo-bua-hieu-qua',
    category: 'Mèo kén ăn',
    title: '5 mẹo giúp mèo kén ăn sạch bát chỉ trong vài phút',
    excerpt:
      'Mèo kén ăn thường rất nhạy với nhiệt độ và mùi thức ăn. Chỉ cần thay đổi cách hâm ấm và xoay vòng vị thịt, giờ ăn của bé sẽ khác hẳn.',
    date: '15/11/2026',
    updatedAt: '21/11/2026',
    readTime: '3 phút đọc',
    image: catPickyImage,
    imageAlt: 'Bé mèo con mướp vân đá liếm mép háo hức trước bát pate gà bí đỏ',
    sections: [
      {
        heading: 'Mèo "ăn bằng mũi" trước khi ăn bằng miệng',
        paragraphs: [
          'Khứu giác quyết định rất lớn việc mèo có chịu ăn hay không. Pate vừa lấy từ tủ mát ra thường bị lạnh và ít tỏa hương, khiến nhiều bé kén ăn chỉ ngửi qua rồi bỏ đi.',
        ],
      },
      {
        heading: '5 thói quen nhỏ nhưng hiệu quả bất ngờ',
        list: [
          'Hâm ấm nhẹ về khoảng 35–38°C (gần thân nhiệt tự nhiên): Ngâm hộp pate trong nước ấm 3–5 phút hoặc quay lò vi sóng 10–15 giây rồi đảo đều.',
          'Dùng đĩa nông, miệng rộng thay vì bát sâu hẹp để râu mèo không bị chạm khó chịu khi ăn.',
          'Xoay vòng 2–3 vị trong tuần (ví dụ: Gà ta & bí đỏ xen kẽ Cá hồi & rau xanh) để bé không bị ngán.',
          'Cho ăn theo khung giờ cố định và cất bát sau 20–30 phút thay vì để đồ ăn cả ngày.',
          'Giữ góc ăn yên tĩnh, tách xa khay cát vệ sinh ít nhất 1,5–2 mét.',
        ],
      },
    ],
  },
  {
    slug: 'khau-phan-pate-tuoi-cho-meo-con-duoi-1-tuoi',
    category: 'Mèo con',
    title: 'Mèo con dưới 1 tuổi nên ăn bao nhiêu pate tươi mỗi ngày?',
    excerpt:
      'Giai đoạn 2–12 tháng tuổi là lúc mèo con lớn nhanh nhất và cần nguồn đạm mềm mịn, giàu năng lượng. Xem bảng gợi ý chia bữa dễ áp dụng tại nhà.',
    date: '11/11/2026',
    updatedAt: '20/11/2026',
    readTime: '4 phút đọc',
    image: catKittenImage,
    imageAlt: 'Bé mèo con lông xám bạc ngồi cạnh đĩa pate mềm mịn trên thảm ấm',
    sections: [
      {
        heading: 'Vì sao mèo con rất hợp ăn pate tươi mềm mịn?',
        paragraphs: [
          'Răng sữa và dạ dày của mèo con dưới 6 tháng tuổi còn nhỏ và nhạy cảm. Pate tươi xay mịn, giàu độ ẩm giúp bé dễ nuốt, dễ tiêu hóa và hấp thụ đạm tối ưu hơn so với hạt cứng.',
        ],
      },
      {
        heading: 'Gợi ý chia bữa theo từng giai đoạn phát triển',
        list: [
          '2 – 4 tháng tuổi: Chia 4 bữa nhỏ/ngày, ưu tiên vị mềm mịn, dễ tiêu như Gà ta & bí đỏ hoặc Gà tây & cà rốt.',
          '4 – 8 tháng tuổi: Chia 3 bữa/ngày, tăng dần lượng ăn theo cân nặng (thường khoảng 5–7% trọng lượng cơ thể/ngày).',
          '8 – 12 tháng tuổi: Chuyển dần về 2–3 bữa/ngày và có thể phối thêm Cá hồi & rau xanh giúp bộ lông trưởng thành mượt đẹp.',
        ],
      },
      {
        heading: 'Theo dõi thể trạng thực tế của bé',
        paragraphs: [
          'Mỗi bé mèo con có tốc độ phát triển và mức độ hiếu động khác nhau. Nếu bạn cần tính lượng gam cụ thể theo cân nặng hiện tại, chỉ cần nhắn Zalo Bếp Nhỏ để được gợi ý chi tiết nhé.',
        ],
      },
    ],
  },
  {
    slug: 'huong-dan-bao-quan-va-ra-dong-pate-tuoi-dung-cach',
    category: 'Cách bảo quản',
    title: 'Cách bảo quản ngăn mát, ngăn đông và rã đông pate tươi giữ trọn vị ngon',
    excerpt:
      'Vì hoàn toàn không dùng chất bảo quản, việc cất giữ đúng nhiệt độ giúp từng hộp pate tươi của Bếp Nhỏ luôn thơm ngon như vừa mới nấu.',
    date: '08/11/2026',
    updatedAt: '18/11/2026',
    readTime: '3 phút đọc',
    image: whyFreshHeroImage,
    imageAlt: 'Chồng hộp pate tươi bảo quản lạnh gọn gàng cùng nguyên liệu rau củ',
    sections: [
      {
        heading: 'Thời gian bảo quản khuyến nghị',
        list: [
          'Ngăn mát tủ lạnh (2–4°C): Dùng ngon nhất trong vòng 3–5 ngày kể từ ngày nấu. Nên đặt ở ngăn giữa tủ lạnh thay vì cánh cửa để nhiệt độ ổn định.',
          'Ngăn đông (-18°C): Bảo quản được đến 30 ngày mà vẫn giữ nguyên chất lượng dinh dưỡng.',
          'Sau khi mở nắp: Dùng muỗng sạch để lấy phần ăn, đậy kín ngay và dùng hết trong vòng 48 giờ.',
        ],
      },
      {
        heading: 'Cách rã đông an toàn nhất',
        paragraphs: [
          'Buổi tối trước khi ngủ, bạn chỉ cần chuyển 1 hộp từ ngăn đông xuống ngăn mát để rã đông chậm qua đêm. Tránh rã đông ở nhiệt độ phòng quá lâu ngoài trời nóng để đảm bảo độ tươi sạch cho bụng bé.',
        ],
      },
    ],
  },
  {
    slug: 'vi-sao-meo-luoi-uong-nuoc-nen-an-thuc-an-giau-am',
    category: 'Sức khỏe & Tiêu hóa',
    title: 'Mèo lười uống nước: Vì sao pate tươi giúp bảo vệ thận và hệ tiết niệu?',
    excerpt:
      'Tập tính sinh học khiến mèo rất ít khi cảm thấy khát. Bổ sung độ ẩm tự nhiên ngay trong từng bữa pate tươi là cách đơn giản nhất để bé đủ nước mỗi ngày.',
    date: '04/11/2026',
    updatedAt: '16/11/2026',
    readTime: '4 phút đọc',
    image: catDailyImage,
    imageAlt: 'Bé mèo tai cụp bước vui vẻ tới bát pate cá hồi tươi trên sàn gỗ ngập nắng',
    sections: [
      {
        heading: 'Cơ chế khát nước rất thấp ở loài mèo',
        paragraphs: [
          'Tổ tiên của mèo sống ở vùng khô hạn và lấy tới 70% lượng nước từ con mồi tươi. Vì vậy ngay cả khi cơ thể đang hơi thiếu nước, nhiều bé mèo nuôi trong nhà vẫn hiếm khi chủ động ra bát uống thêm.',
        ],
      },
      {
        heading: 'Sự khác biệt về độ ẩm giữa hạt khô và pate tươi',
        list: [
          'Thức ăn hạt khô chỉ chứa khoảng 8–10% độ ẩm, buộc mèo phải uống rất nhiều nước bù lại.',
          'Pate tươi nấu chậm giữ lại 70–75% độ ẩm tự nhiên từ nước dùng thịt và rau củ, giúp bé nạp nước tự nhiên trong mỗi miếng ăn.',
          'Khi đủ ẩm, nước tiểu của bé bớt đậm đặc hơn, giảm áp lực lâu dài cho thận và bàng quang.',
        ],
      },
    ],
  },
  {
    slug: 'bi-quyet-duong-long-meo-muot-giam-rung-bang-omega-3',
    category: 'Dinh dưỡng',
    title: 'Dưỡng lông mèo mềm mượt, giảm rụng lông tự nhiên từ bữa ăn giàu Omega-3',
    excerpt:
      'Bộ lông xơ rối hay rụng nhiều quanh năm thường bắt nguồn từ việc thiếu axit béo thiết yếu. Khám phá vai trò của cá hồi tươi và dầu cá trong khẩu phần của mèo.',
    date: '30/10/2026',
    updatedAt: '12/11/2026',
    readTime: '3 phút đọc',
    image: sliderCookedImage,
    imageAlt: 'Bát pate tươi nấu chín mềm ẩm với thịt gà xé và bí đỏ',
    sections: [
      {
        heading: 'Dấu hiệu bộ lông cho thấy bữa ăn cần thêm dưỡng chất',
        paragraphs: [
          'Bên cạnh việc thay lông theo mùa, nếu bạn thấy lông bé khô ráp, có vảy gàu nhỏ trên lưng hoặc rụng kéo dài nhiều tháng, rất có thể khẩu phần hằng ngày đang thiếu đạm chất lượng cao và axit béo Omega-3 (EPA, DHA).',
        ],
      },
      {
        heading: 'Kết hợp dinh dưỡng và chải lông đúng cách',
        list: [
          'Xen kẽ 2–3 bữa/tuần với công thức Cá hồi & rau xanh giàu Omega-3 tự nhiên.',
          'Duy trì độ ẩm tốt trong thức ăn để làn da dưới lớp lông không bị khô.',
          'Chải lông nhẹ nhàng 2–3 lần mỗi tuần giúp kích thích tuần hoàn da và giảm búi lông.',
        ],
      },
    ],
  },
  {
    slug: 'ben-trong-mot-me-pate-tuoi-nha-nau-cua-bep-nho',
    category: 'Chuyện Bếp Nhỏ',
    title: 'Bên trong một mẻ pate tươi nấu mới mỗi sáng tại Bếp Nhỏ',
    excerpt:
      'Từ khâu chọn ức gà, cá hồi tươi sáng sớm đến công đoạn hấp chậm ở 90°C và chia hộp kín — cùng ghé thăm quy trình làm nên bữa ngon cho các bé mèo.',
    date: '25/10/2026',
    updatedAt: '10/11/2026',
    readTime: '3 phút đọc',
    image: heroImage,
    imageAlt: 'Ba bé mèo nhà Bếp Nhỏ quây quần bên bát pate gà bí đỏ trên bàn bếp sáng',
    sections: [
      {
        heading: 'Bắt đầu từ mong muốn nấu bữa tử tế cho chính các bé mèo trong nhà',
        paragraphs: [
          'Bếp Nhỏ ra đời rất giản dị: từ căn bếp gia đình tự tay nấu pate mỗi tuần cho chính 3 bé mèo nhà mình ăn. Khi thấy các bé ăn sạch bát, lông mượt và bụng êm hơn rõ rệt, Bếp quyết định chia sẻ những mẻ pate nấu mới này tới nhiều sen hơn.',
        ],
      },
      {
        heading: '3 nguyên tắc không bao giờ thỏa hiệp ở Bếp Nhỏ',
        list: [
          'Chỉ dùng thịt tươi và rau củ sạch chuẩn người ăn, sơ chế mới theo từng mẻ nhỏ.',
          'Hấp chậm ở nhiệt độ vừa phải (~90°C) để giữ trọn mùi thịt thơm tự nhiên và độ ẩm cao.',
          'Hoàn toàn không chất bảo quản, không bột độn, không hương liệu nhân tạo.',
        ],
      },
    ],
  },
  {
    slug: 'meo-chia-hop-va-mang-pate-khi-di-xa',
    category: 'Cách bảo quản',
    title: 'Đóng hộp kín gọn gàng: Mẹo chuẩn bị pate cho mèo khi bận rộn cả tuần',
    excerpt:
      'Cách sắp xếp ngăn đông và ngăn mát chỉ mất 2 phút mỗi tối để dù đi làm bận rộn, bé mèo ở nhà vẫn luôn có bữa tươi ấm nóng.',
    date: '20/10/2026',
    updatedAt: '05/11/2026',
    readTime: '2 phút đọc',
    image: lifestyleImage,
    imageAlt: 'Hai bé mèo con hào hứng bên hai hộp pate tươi đậy nắp kín',
    sections: [
      {
        heading: 'Quy tắc "1 hộp ngăn mát, phần còn lại ngăn đông"',
        paragraphs: [
          'Ngay khi nhận đơn giao lạnh từ Bếp Nhỏ, bạn chỉ cần để sẵn 1–2 hộp đủ ăn trong 2 ngày ở ngăn mát, các hộp còn lại xếp gọn lên ngăn đông. Cứ mỗi tối trước khi đi ngủ, chuyển 1 hộp xuống ngăn mát là sáng hôm sau mở ra hâm ấm được ngay.',
        ],
      },
      {
        heading: 'Ghi chú nhỏ khi chọn kích cỡ hộp',
        paragraphs: [
          'Nếu nhà chỉ có 1 bé mèo ăn ít, bạn hãy nhắn Bếp chia hộp nhỏ để mỗi lần mở nắp dùng gọn trong 1–2 ngày, lúc nào pate cũng giữ được mùi thơm ngon nhất.',
        ],
      },
    ],
  },
]
