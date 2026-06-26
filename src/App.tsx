import { useState, useEffect } from 'react';
import { 
  motion, 
  AnimatePresence 
} from 'motion/react';
import { 
  Sparkles, 
  ArrowRight, 
  Shield, 
  Award, 
  Clock, 
  Flame, 
  RotateCcw, 
  Send, 
  CheckCircle2, 
  ChevronRight, 
  AlertTriangle, 
  Moon, 
  Sun, 
  User, 
  Briefcase, 
  Play, 
  Info,
  TrendingUp,
  Zap,
  HelpCircle,
  FileText,
  Volume2,
  VolumeX
} from 'lucide-react';
import { soundEngine } from './lib/sound';
import BackgroundGrid from './components/BackgroundGrid';
import TriumphConfetti from './components/TriumphConfetti';

// Define structures for TypeScript
interface Choice {
  key: string;
  title: string;
  detail: string;
  scores: {
    trust: number;
    speed: number;
    value: number;
    risk: number;
  };
  outcome: string;
}

interface StoryStep {
  step: number;
  timeRemaining: string;
  badge: string;
  title: string;
  text: string;
  image: string;
  choices: Choice[];
}

interface PickedChoice extends Choice {
  step: number;
  stepTitle: string;
}

interface PlayerRole {
  id: string;
  name: string;
  description: string;
  icon: any;
  bonusText: string;
  bonuses: {
    trust: number;
    speed: number;
    value: number;
    risk: number;
  };
}

const ROLES: PlayerRole[] = [
  {
    id: 'consultant',
    name: 'Chuyên Gia Giải Pháp',
    description: 'Thấu hiểu công nghệ và nhu cầu hạ tầng B2B thực chiến của khách hàng.',
    icon: Sparkles,
    bonusText: '+2 Điểm Tin Cậy ban đầu',
    bonuses: { trust: 2, speed: 0, value: 0, risk: 0 }
  },
  {
    id: 'negotiator',
    name: 'Đàm Phán Sắc Sảo',
    description: 'Tối ưu tài chính, quyết đoán dưới áp lực ngân sách cắt giảm.',
    icon: Briefcase,
    bonusText: '+2 Điểm Giá Trị ban đầu',
    bonuses: { trust: 0, speed: 0, value: 2, risk: 0 }
  },
  {
    id: 'commander',
    name: 'Chỉ Huy Tốc Độ',
    description: 'Quyết định chớp nhoáng, điều phối dự án cực nhanh trong khủng hoảng.',
    icon: Zap,
    bonusText: '+2 Điểm Tốc Độ ban đầu',
    bonuses: { trust: 0, speed: 2, value: 0, risk: 0 }
  }
];

const STORY: StoryStep[] = [
  {
    step: 1,
    timeRemaining: "72 Giờ",
    badge: 'Khủng Hoảng Lúc Nửa Đêm',
    title: 'Email từ Khách hàng: "Phương án của Viettel quá chậm và quá đắt!"',
    text: 'Một email ngắn từ Giám đốc vận hành khách hàng làm đông cứng cả phòng họp chiến dịch. Họ đe dọa hủy thương vụ trị giá hàng chục tỷ nếu không có đề xuất thay thế giải quyết triệt để bài toán chi phí và tiến độ chuyển đổi số cho 250 điểm vận hành. Trưởng nhóm nhìn bạn: "Mất thương vụ này, toàn bộ mục tiêu quý của chúng ta sụp đổ."',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
    choices: [
      {
        key: 'A',
        title: 'Rà soát lại toàn bộ dữ liệu triển khai lịch sử',
        detail: 'An toàn hơn. Dành 4 giờ phân tích báo cáo kỹ thuật cũ để tìm căn cứ cắt giảm.',
        scores: { trust: 1, speed: -1, value: 1, risk: 0 },
        outcome: 'Bạn chọn phương án thận trọng. Đội thu thập được nhiều dữ liệu lịch sử chuẩn xác nhưng thời gian đàm phán bị rút ngắn, khiến áp lực tiến độ đè nặng.'
      },
      {
        key: 'B',
        title: 'Gọi trực tiếp cho đầu mối kỹ thuật phía khách hàng',
        detail: 'Mạo hiểm. Thẳng thắn dò hỏi nút thắt vận hành thực sự mà họ đang lo sợ.',
        scores: { trust: 3, speed: 2, value: 1, risk: 1 },
        outcome: 'Bạn có cuộc gọi xuyên đêm đắt giá. Khách hàng tiết lộ: Họ không chỉ sợ giá cao, mà sợ nhất là hệ thống chuyển đổi bị gián đoạn gây tê liệt chuỗi bán lẻ.'
      }
    ]
  },
  {
    step: 2,
    timeRemaining: "54 Giờ",
    badge: 'Thiết Kế Phương Án Tác Chiến',
    title: 'Phòng họp chia phe: Bán gói chuẩn hay Tái cấu trúc lộ trình?',
    text: 'Đã 18 giờ trôi qua. Nhóm kỹ sư muốn giữ nguyên mô hình Gói Chuẩn để cam kết tiến độ an toàn, dễ phê duyệt. Tuy nhiên, nếu không cá nhân hóa giải pháp, khách hàng sẽ thấy ta không thực sự giải quyết lo ngại gián đoạn vận hành của họ. Bạn sẽ chọn hướng đi nào?',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
    choices: [
      {
        key: 'A',
        title: 'Bám sát Gói Lõi Chuẩn của Viettel',
        detail: 'Nhanh gọn, cam kết SLA chuẩn, giảm giá trực tiếp 5% để bù đắp áp lực giá.',
        scores: { trust: 0, speed: 3, value: -1, risk: 2 },
        outcome: 'Bạn chọn sự nhanh chóng của sản phẩm chuẩn. Quy trình phê duyệt nội bộ của Viettel rất nhanh, nhưng khách hàng phản hồi lạnh nhạt vì giải pháp chưa chạm đúng nỗi đau gián đoạn.'
      },
      {
        key: 'B',
        title: 'Tái thiết kế giải pháp thành 2 giai đoạn linh hoạt',
        detail: 'Cam kết chuyển đổi cuốn chiếu 30 điểm thử nghiệm, chứng minh không gián đoạn rồi mới mở rộng.',
        scores: { trust: 3, speed: -1, value: 3, risk: 0 },
        outcome: 'Bạn đưa ra đề xuất mang tính chiến lược cao. Khách hàng cực kỳ ấn tượng vì phương án cuốn chiếu giảm thiểu tối đa rủi ro vận hành, dù đội ngũ của bạn sẽ phải thiết kế bản vẽ chi tiết hơn.'
      }
    ]
  },
  {
    step: 3,
    timeRemaining: "36 Giờ",
    badge: 'Xây Dựng Đội Ngũ Tiên Phong',
    title: 'Áp lực vận hành đè nặng: Chọn đội hình tinh nhuệ hay toàn lực?',
    text: 'Giải pháp tạm thời được thông qua, nhưng giờ là lúc triển khai kỹ thuật thử nghiệm. Để chuẩn bị cho bản demo cam kết kỹ thuật trước ban điều hành đối tác, bạn cần quyết định nhân sự: Một nhóm tinh gọn phản ứng nhanh hay kéo thêm các chuyên gia đầu ngành phối hợp chặt chẽ?',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
    choices: [
      {
        key: 'A',
        title: 'Cử nhóm đặc nhiệm tinh gọn (3 nhân sự cốt cán)',
        detail: 'Tốc độ phản hồi cực nhanh, ra quyết định trực tiếp không qua nhiều tầng trung gian.',
        scores: { trust: 1, speed: 3, value: 0, risk: 3 },
        outcome: 'Nhóm đặc nhiệm hành động thần tốc, phản hồi email khách hàng trong vòng 5 phút. Tuy nhiên, áp lực quá tải khiến một vài thông số cam kết SLA bị tính toán thiếu biên an toàn.'
      },
      {
        key: 'B',
        title: 'Triệu tập Ban Chuyên Gia đa lĩnh vực (Giải pháp + Vận hành + PM)',
        detail: 'Đảm bảo bản trình bày hoàn hảo không tì vết, mọi rủi ro kỹ thuật đều được kiểm soát.',
        scores: { trust: 3, speed: 0, value: 3, risk: -1 },
        outcome: 'Dù mất nhiều thời gian họp đồng thuận chéo nội bộ, bản demo kỹ thuật đạt độ tin cậy tuyệt đối. Khách hàng thấy rõ sức mạnh hạ tầng hùng hậu và sự nghiêm túc của Viettel.'
      }
    ]
  },
  {
    step: 4,
    timeRemaining: "18 Giờ",
    badge: 'Cuộc Đấu Trí Tài Chính',
    title: 'Cuộc họp trực diện thương thảo ngân sách đầy căng thẳng',
    text: 'Đối tác đưa ra đòn quyết định: “Đối thủ của các bạn sẵn sàng giảm thêm 12% tổng chi phí và cam kết phạt SLA nặng hơn. Chúng tôi muốn Viettel đưa ra mức giá tốt nhất lúc này, hoặc cuộc chơi dừng lại.” Cả căn phòng họp lặng đi dồn ánh mắt về phía bạn.',
    image: 'https://images.unsplash.com/photo-1642543492481-44e81e3914a7?auto=format&fit=crop&w=1200&q=80',
    choices: [
      {
        key: 'A',
        title: 'Chấp nhận giảm giá sâu 10% để giữ chân thương vụ',
        detail: 'Hy sinh biên lợi nhuận để đổi lấy tiến độ chốt nhanh gọn.',
        scores: { trust: 1, speed: 3, value: -2, risk: 2 },
        outcome: 'Thương vụ được giữ lại tạm thời. Phía đối tác hài lòng với con số, nhưng nội bộ ban tài chính Viettel bắt đầu cảnh báo đỏ về mức biên lợi nhuận của dự án.'
      },
      {
        key: 'B',
        title: 'Từ chối đua giá, cam kết gói dịch vụ quản trị VIP đi kèm',
        detail: 'Bảo vệ giá trị cốt lõi. Chứng minh gói bảo trì cao cấp 24/7 của Viettel giúp họ tiết kiệm hàng tỷ đồng rủi ro.',
        scores: { trust: 3, speed: -1, value: 3, risk: 0 },
        outcome: 'Bạn bản lĩnh giữ vững vị thế. Bằng cách phân tích chi tiết "Tổng chi phí sở hữu" (TCO), bạn thuyết phục khách hàng rằng giá rẻ của đối thủ đi kèm với chi phí hỗ trợ đắt đỏ sau này.'
      }
    ]
  },
  {
    step: 5,
    timeRemaining: "3 Giờ",
    badge: 'Chốt Thương Vụ Cuối Cùng',
    title: 'Thời khắc bấm nút gửi bản Đề xuất Quyết định',
    text: 'Chỉ còn 3 giờ trước khi Hội đồng quản trị đối tác tiến hành bỏ phiếu duyệt nhà cung cấp cuối cùng. Toàn bộ tài liệu kỹ thuật, tài chính đã hoàn tất. Bạn cần đưa ra lựa chọn đóng gói cuối cùng để gửi đi.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80',
    choices: [
      {
        key: 'A',
        title: 'Phương án Gói Chuẩn Tốc Độ',
        detail: 'Cam kết triển khai đồng loạt toàn bộ điểm, tặng kèm thời hạn dùng thử 1 tháng.',
        scores: { trust: 1, speed: 3, value: 1, risk: 2 },
        outcome: 'Đề xuất tập trung mạnh vào quy mô nhanh chóng được chuyển đi. Cả đội thở phào nhẹ nhõm, giờ chỉ còn chờ kết quả bỏ phiếu của Hội đồng quản trị.'
      },
      {
        key: 'B',
        title: 'Phương án Lộ Trình Vàng Chắc Chắn',
        detail: 'Cam kết chuyển đổi cuốn chiếu chia làm 2 pha, kèm cam kết hoàn tiền nếu gián đoạn vận hành quá 15 phút.',
        scores: { trust: 3, speed: 1, value: 3, risk: -1 },
        outcome: 'Bản cam kết đanh thép về chất lượng dịch vụ vận hành đã được gửi đi. Đây là phương án thể hiện bản lĩnh tuyệt đối của đội ngũ giải pháp Viettel.'
      }
    ]
  }
];

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [gameState, setGameState] = useState<'start' | 'playing' | 'outcome' | 'ended'>('start');
  const [playerName, setPlayerName] = useState('');
  const [selectedRole, setSelectedRole] = useState<PlayerRole | null>(null);
  const [muted, setMuted] = useState(soundEngine.getMuteState());
  
  // Scores
  const [scores, setScores] = useState({
    trust: 5,
    speed: 5,
    value: 5,
    risk: 2
  });

  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [picks, setPicks] = useState<PickedChoice[]>([]);
  const [lastSelectedChoice, setLastSelectedChoice] = useState<Choice | null>(null);

  // Set up default theme on load
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    soundEngine.playClick();
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const toggleMute = () => {
    const nextState = soundEngine.toggleMute();
    setMuted(nextState);
    if (!nextState) {
      setTimeout(() => soundEngine.playClick(), 50);
    }
  };

  const handleStartGame = (role: PlayerRole) => {
    if (!playerName.trim()) {
      alert('Vui lòng nhập tên của bạn trước khi bắt đầu hành trình!');
      return;
    }
    soundEngine.playClick();
    setSelectedRole(role);
    setScores({
      trust: 5 + role.bonuses.trust,
      speed: 5 + role.bonuses.speed,
      value: 5 + role.bonuses.value,
      risk: 2 + role.bonuses.risk
    });
    setGameState('playing');
    setCurrentStepIndex(0);
    setPicks([]);
    setLastSelectedChoice(null);
  };

  const handleSelectChoice = (choice: Choice) => {
    setLastSelectedChoice(choice);
    
    // Play contextual sound
    if (choice.scores.risk > 1 || choice.scores.trust < 0) {
      soundEngine.playRisk();
    } else if (choice.scores.trust > 1 || choice.scores.value > 1) {
      soundEngine.playSuccess();
    } else {
      soundEngine.playClick();
    }
    
    // Update temporary state for the feedback transition screen
    setGameState('outcome');
  };

  const handleProceedFromOutcome = () => {
    if (!lastSelectedChoice) return;

    soundEngine.playClick();

    // Calculate new scores, clamping between 0 and 10
    const newTrust = Math.max(0, Math.min(10, scores.trust + lastSelectedChoice.scores.trust));
    const newSpeed = Math.max(0, Math.min(10, scores.speed + lastSelectedChoice.scores.speed));
    const newValue = Math.max(0, Math.min(10, scores.value + lastSelectedChoice.scores.value));
    const newRisk = Math.max(0, Math.min(10, scores.risk + lastSelectedChoice.scores.risk));

    setScores({
      trust: newTrust,
      speed: newSpeed,
      value: newValue,
      risk: newRisk
    });

    const currentStep = STORY[currentStepIndex];
    const updatedPicks = [
      ...picks,
      {
        ...lastSelectedChoice,
        step: currentStep.step,
        stepTitle: currentStep.title
      }
    ];
    setPicks(updatedPicks);

    if (currentStepIndex < STORY.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
      setGameState('playing');
    } else {
      const endingDetails = getEndingDetailsWithParams(newTrust, newSpeed, newValue, newRisk, updatedPicks);
      if (endingDetails.type === 'epic-win') {
        soundEngine.playWin();
      } else if (endingDetails.type === 'speedy-win') {
        soundEngine.playSuccess();
      } else {
        soundEngine.playLoss();
      }
      setGameState('ended');
    }
  };

  const handleRestart = () => {
    soundEngine.playClick();
    setGameState('start');
    setCurrentStepIndex(0);
    setPicks([]);
    setLastSelectedChoice(null);
    setScores({
      trust: 5,
      speed: 5,
      value: 5,
      risk: 2
    });
  };

  // Determine game ending narrative
  const getEndingDetailsWithParams = (t: number, s: number, v: number, r: number, picksList: PickedChoice[]) => {
    const bCount = picksList.filter(p => p.key === 'B').length;

    if (t >= 8 && v >= 7 && r <= 4 && bCount >= 3) {
      return {
        type: 'epic-win',
        badge: 'KẾT THÚC 1 · THẮNG LỚN CHIẾN LƯỢC',
        title: 'Ký Hợp Đồng Đối Tác Toàn Diện Trị Giá 45 Tỷ VNĐ!',
        text: 'Chỉ 15 phút trước khi hết hạn chốt, Giám đốc điều hành đối tác gọi điện chúc mừng nhóm dự án của Viettel. Ông chia sẻ phương án của Viettel không phải rẻ nhất, nhưng là phương án duy nhất chứng minh được sự thấu hiểu tuyệt đối bài toán vận hành thực tế thông qua lộ trình cuốn chiếu thông minh và chính sách SLA chặt chẽ. Hợp đồng chuyển đổi số được ký kết thuận lợi, đồng thời Viettel được nâng lên tầm Đối tác Chiến lược Dài hạn cho toàn bộ hệ sinh thái của họ.',
        illustration: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
        rank: 'Kế Sách Gia Kiệt Xuất 🌟',
        colorClass: 'text-emerald-400 border-emerald-500/20 bg-emerald-950/20',
        advice: 'Bằng việc lắng nghe nỗi lo thật của khách hàng và kiên quyết bảo vệ giá trị giải pháp thay vì đua giá rẻ, bạn đã thiết lập một chuẩn mực mới cho quy trình bán hàng tư vấn B2B cao cấp của Viettel!'
      };
    } else if (s >= 8 && (r >= 5 || v <= 4)) {
      return {
        type: 'speedy-win',
        badge: 'KẾT THÚC 2 · CHỐT ĐƯỢC NHƯNG HỤT LỰC',
        title: 'Ký Hợp Đồng Với Biên Lợi Nhuận Thấp & SLA Rủi Ro Cao',
        text: 'Thương vụ được ký kết ngay sát giờ G, cứu nguy cho chỉ số KPI doanh thu của quý. Tuy nhiên, do liên tục chọn các phương án bám gói chuẩn, nhượng bộ giá mạnh và cắt giảm quy trình khảo sát kỹ thuật, Viettel phải đối mặt với mức phạt SLA vô cùng khắc nghiệt trong khi biên lợi nhuận bị bóp nghẹt. Đội ngũ kỹ thuật phía sau đang cực kỳ căng thẳng để gánh dự án vận hành thực tế.',
        illustration: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
        rank: 'Người Đàm Phán Thực Dụng ⚙️',
        colorClass: 'text-amber-400 border-amber-500/20 bg-amber-950/20',
        advice: 'Bạn đã chốt được thương vụ bằng tốc độ phản ứng cực nhanh, nhưng hãy cẩn thận với cái bẫy giảm giá sâu và cam kết khống SLA. Trong tương lai, việc cá nhân hóa giải pháp sẽ mang lại biên an toàn và lợi nhuận tốt hơn cho doanh nghiệp.'
      };
    } else {
      return {
        type: 'loss',
        badge: 'KẾT THÚC 3 · MẤT THƯƠNG VỤ VÀO PHÚT CHÓT',
        title: 'Khách Hàng Chọn Nhà Thầu Phụ Do Không Đạt Niềm Tin',
        text: 'Email từ chối chính thức được gửi đến hòm thư lúc 23:45 đêm. Đối tác đánh giá cao thương hiệu của Viettel, nhưng họ quyết định lựa chọn đối thủ cạnh tranh vì cảm nhận đội ngũ tư vấn chưa thực sự thấu hiểu và bảo đảm được giải pháp tránh gián đoạn chuỗi vận hành bán lẻ. Chuỗi quyết định quá an toàn hoặc vội vã đã làm xói mòn lòng tin vào năng lực thực chiến của đội.',
        illustration: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
        rank: 'Bài Học Thực Chiến Đắt Giá 🕯️',
        colorClass: 'text-rose-400 border-rose-500/20 bg-rose-950/20',
        advice: 'Thất bại là mẹ thành công. Trong các thương vụ B2B quy mô lớn, khách hàng mua giải pháp giải quyết nỗi sợ vận hành chứ không chỉ mua một bảng giá rẻ. Hãy thử lại để xây dựng lộ trình lấy khách hàng làm trọng tâm hơn!'
      };
    }
  };

  const getEndingDetails = () => {
    return getEndingDetailsWithParams(scores.trust, scores.speed, scores.value, scores.risk, picks);
  };

  const currentStep = STORY[currentStepIndex];

  return (
    <div className="min-h-screen bg-[#08090d] text-slate-100 font-sans transition-colors duration-300 relative overflow-x-hidden">
      
      {/* Dynamic interactive backdrop grid canvas (Sleek Interface) */}
      <BackgroundGrid />

      {/* Render triumph confetti shower on Strategic Epic Victory */}
      {gameState === 'ended' && getEndingDetails().type === 'epic-win' && (
        <TriumphConfetti />
      )}

      {/* Animated Background Gradient Effect (Sleek Interface) */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/10 rounded-full blur-[130px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-purple-600/10 rounded-full blur-[160px]" />
        <div className="absolute top-1/3 left-1/3 w-[80%] h-[80%] bg-viettel/5 rounded-full blur-[150px]" />
      </div>

      {/* TOP NAVBAR */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-black/40 border-b border-white/5 shadow-lg transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-viettel flex items-center justify-center text-white shadow-lg shadow-red-500/10">
              <Flame className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h1 className="font-display font-extrabold text-base sm:text-lg tracking-tight bg-gradient-to-r from-viettel to-orange-500 bg-clip-text text-transparent">
                72 GIỜ CHỐT THƯƠNG VỤ
              </h1>
              <p className="text-[10px] sm:text-xs text-neutral-500 dark:text-neutral-400 font-medium">
                Chiến dịch B2B Viettel Giải Pháp Doanh Nghiệp
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {gameState === 'playing' && (
              <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-red-50 dark:bg-red-950/30 border border-red-100 dark:border-red-900/50 rounded-full">
                <Clock className="w-3.5 h-3.5 text-viettel animate-spin" />
                <span className="text-xs font-bold text-viettel">Thời hạn: {currentStep?.timeRemaining}</span>
              </div>
            )}
            
            {/* Audio Toggle Control Button */}
            <button 
              onClick={toggleMute}
              className="p-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-all cursor-pointer text-slate-400 hover:text-white"
              title={muted ? "Bật âm thanh hiệu ứng" : "Tắt âm thanh hiệu ứng"}
            >
              {muted ? <VolumeX className="w-4 h-4 text-rose-500" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
            </button>

            <button 
              onClick={toggleTheme}
              className="p-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-all cursor-pointer"
              title="Đổi giao diện Sáng / Tối"
            >
              {theme === 'light' ? <Moon className="w-4 h-4 text-neutral-600" /> : <Sun className="w-4 h-4 text-yellow-400" />}
            </button>

            {gameState !== 'start' && (
              <button 
                onClick={handleRestart}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-neutral-600 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-all cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Chơi lại</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <AnimatePresence mode="wait">
          
          {/* SCREEN 1: WELCOME & ROLE SELECTION */}
          {gameState === 'start' && (
            <motion.div 
              key="start-screen"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="max-w-4xl mx-auto"
            >
              {/* Cover Card */}
              <div className="glass-panel rounded-3xl overflow-hidden mb-8 shadow-2xl relative">
                {/* Visual Accent Light */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="relative h-64 sm:h-80 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08090d] via-slate-950/40 to-transparent z-10" />
                  <img 
                    src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80" 
                    alt="B2B Corporate Team Meeting"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transform scale-105 hover:scale-100 transition-transform duration-700"
                  />
                  <div className="absolute bottom-6 left-6 right-6 z-20 text-white">
                    <span className="px-3 py-1 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-[10px] font-extrabold uppercase tracking-widest rounded-full">
                      Mô Phỏng Tương Tác
                    </span>
                    <h2 className="font-display text-2xl sm:text-4xl font-black mt-2 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">
                      72 Giờ Chốt Thương Vụ Chiến Lược
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
                      Bạn có đủ bản lĩnh lãnh đạo đội ngũ giải pháp Viettel vượt qua khủng hoảng, lấy lại lòng tin khách hàng và chốt thành công thương vụ triệu đô?
                    </p>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="space-y-6">
                    {/* Tư Duy Sáng Tạo & Tầm Nhìn Doanh Nghiệp */}
                    <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-950/40 via-indigo-950/20 to-slate-950/40 border border-indigo-500/10 relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />
                      <div className="flex gap-4">
                        <div className="p-3 bg-indigo-500/10 rounded-xl h-fit border border-indigo-500/20 text-indigo-400 group-hover:scale-110 transition-transform duration-300">
                          <Sparkles className="w-5 h-5 animate-pulse text-indigo-400" />
                        </div>
                        <div className="space-y-2">
                          <h4 className="text-sm font-bold text-white tracking-wide flex items-center gap-2">
                            <span>SỨ MỆNH CHIẾN LƯỢC: SÁNG TẠO & THAY ĐỔI TƯ DUY B2B</span>
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                          </h4>
                          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                            Trong kỷ nguyên số, một giải pháp đóng gói sẵn không còn đủ sức bảo vệ vị thế của doanh nghiệp trước các thách thức cạnh tranh khốc liệt. Sự bứt phá thực sự chỉ đến khi chúng ta dũng cảm <span className="text-indigo-400 font-semibold">thay đổi tư duy</span> – chuyển dịch từ việc "bán những gì ta có" sang "thiết kế giải pháp cá nhân hóa theo đúng nỗi đau của khách hàng". 
                          </p>
                          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                            Sự <span className="text-emerald-400 font-semibold">sáng tạo không giới hạn</span> trong thiết kế lộ trình chuyển đổi cuốn chiếu, tối ưu hóa nguồn lực nhân sự, và tiên phong chịu trách nhiệm cam kết chất lượng (SLA) chính là đòn bẩy vạn năng để hóa giải khủng hoảng thương thảo, giữ chân khách hàng lớn, và nâng cấp doanh nghiệp thành đối tác chiến lược vĩnh cửu.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* User Profile Creation */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                        Nhập Tên Nhà Chỉ Huy Chiến Dịch:
                      </label>
                      <div className="relative rounded-2xl shadow-xs">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                          <User className="h-4 w-4 text-indigo-400" />
                        </div>
                        <input
                          type="text"
                          value={playerName}
                          onChange={(e) => setPlayerName(e.target.value)}
                          maxLength={30}
                          placeholder="Nhập tên hoặc danh xưng của bạn..."
                          className="block w-full pl-11 pr-4 py-3 sm:py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm sm:text-base font-medium"
                        />
                      </div>
                    </div>

                    {/* Role Pick */}
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                          Chọn Chức Danh / Lợi Thế Tác Chiến:
                        </label>
                        <span className="text-[11px] text-slate-500 italic">Mỗi chức danh cho điểm chỉ số khởi đầu khác nhau</span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {ROLES.map((role) => {
                          const IconComponent = role.icon;
                          const isSelected = selectedRole?.id === role.id;
                          return (
                            <button
                              key={role.id}
                              type="button"
                              onClick={() => setSelectedRole(role)}
                              className={`text-left p-5 rounded-2xl border transition-all cursor-pointer relative group flex flex-col justify-between h-full ${
                                isSelected 
                                  ? 'border-indigo-500 bg-indigo-500/10 shadow-[0_0_20px_rgba(99,102,241,0.25)] text-white' 
                                  : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10 text-slate-300'
                              }`}
                            >
                              <div>
                                <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${
                                  isSelected ? 'bg-indigo-500 text-white' : 'bg-white/10 text-slate-300'
                                }`}>
                                  <IconComponent className="w-4 w-4" />
                                </div>
                                <h3 className="font-display font-bold text-sm text-white mb-1">
                                  {role.name}
                                </h3>
                                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                                  {role.description}
                                </p>
                              </div>

                              <span className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-md self-start ${
                                isSelected 
                                  ? 'bg-indigo-500/20 text-indigo-400' 
                                  : 'bg-white/5 text-slate-400 group-hover:bg-white/10'
                              }`}>
                                {role.bonusText}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2">
                      <button
                        onClick={() => selectedRole && handleStartGame(selectedRole)}
                        disabled={!playerName.trim() || !selectedRole}
                        className={`w-full py-4 px-6 rounded-2xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-all cursor-pointer ${
                          playerName.trim() && selectedRole
                            ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:opacity-95 hover:translate-y-[-1px]'
                            : 'bg-white/5 border border-white/5 text-slate-500 cursor-not-allowed'
                        }`}
                      >
                        <span>Bắt đầu cuộc đấu trí</span>
                        <Play className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Info Box */}
              <div className="glass-panel rounded-2xl p-5 flex gap-4">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                  <Info className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-indigo-300 mb-1">
                    Hướng dẫn tính điểm & sinh tồn:
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Bạn khởi đầu với các chỉ số cơ bản là <strong className="text-white">5 Tin Cậy</strong>, <strong className="text-white">5 Tốc Độ</strong>, <strong className="text-white">5 Giá Trị</strong> và <strong className="text-white">2 Rủi Ro</strong>. Mọi lựa chọn đều có điểm cộng và trừ trực tiếp lên chỉ số. Để đạt được kết cục <strong className="text-indigo-400">Thắng Lớn Chiến Lược</strong>, bạn phải duy trì lòng tin tối đa và bảo vệ giá trị giải pháp tối ưu cho Viettel.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* SCREEN 2: ACTIVE GAMEPLAY */}
          {gameState === 'playing' && (
            <motion.div 
              key="gameplay-screen"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              {/* LEFT COLUMN: ACTIVE STEP & CHOICES (8 COLS) */}
              <div className="lg:col-span-8 space-y-6">
                
                {/* Situation Card */}
                <div className="glass-panel rounded-3xl overflow-hidden shadow-2xl">
                  <div className="relative h-48 sm:h-64 overflow-hidden">
                    <img 
                      src={currentStep.image} 
                      alt={currentStep.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#08090d] via-transparent to-transparent" />
                    
                    {/* Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3.5 py-1.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-[10px] font-black uppercase tracking-wider text-white rounded-full shadow-lg shadow-indigo-500/20">
                        {currentStep.badge}
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <div className="flex items-center gap-2 text-xs text-indigo-300 font-bold mb-1">
                        <Clock className="w-3.5 h-3.5 animate-spin" />
                        <span>Hạn chốt còn {currentStep.timeRemaining}</span>
                      </div>
                      <h3 className="font-display font-extrabold text-lg sm:text-2xl tracking-tight leading-tight">
                        {currentStep.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8">
                    <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                      {currentStep.text}
                    </p>

                    <div className="border-t border-white/5 pt-6">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-300 mb-4">
                        ĐƯA RA QUYẾT ĐỊNH CỦA BẠN:
                      </h4>

                      <div className="space-y-4">
                        {currentStep.choices.map((choice) => (
                          <button
                            key={choice.key}
                            onClick={() => handleSelectChoice(choice)}
                            className="w-full text-left p-5 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-indigo-500/50 hover:shadow-[0_0_20px_rgba(99,102,241,0.15)] transition-all duration-200 group relative flex items-start gap-4 cursor-pointer"
                          >
                            <div className="w-9 h-9 rounded-xl bg-white/10 group-hover:bg-indigo-600 group-hover:text-white text-slate-300 flex items-center justify-center shrink-0 font-display font-black text-sm transition-colors">
                              {choice.key}
                            </div>
                            <div className="space-y-1">
                              <h5 className="font-sans font-bold text-sm sm:text-base text-white group-hover:text-indigo-400 transition-colors leading-tight">
                                {choice.title}
                              </h5>
                              <p className="text-xs text-slate-400 leading-normal">
                                {choice.detail}
                              </p>
                            </div>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200">
                              <ChevronRight className="w-5 h-5 text-indigo-400" />
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Progress Indicators */}
                <div className="glass-panel rounded-2xl p-5 shadow-xs">
                  <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400 mb-2">
                    <span>HÀNH TRÌNH TƯƠNG TÁC</span>
                    <span>Bước {currentStep.step} / {STORY.length}</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-indigo-500 via-purple-600 to-rose-500" 
                      initial={{ width: 0 }}
                      animate={{ width: `${(currentStep.step / STORY.length) * 100}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </div>

              </div>

              {/* RIGHT COLUMN: METRICS & BRANCH TIMELINE (4 COLS) */}
              <div className="lg:col-span-4 space-y-6">
                
                {/* Metric Board */}
                <div className="glass-panel rounded-3xl p-6 shadow-lg relative overflow-hidden">
                  <h4 className="text-xs font-black uppercase tracking-widest text-indigo-400 mb-4 flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-indigo-400" />
                    BẢNG ĐIỀU HÀNH CHỈ SỐ B2B
                  </h4>

                  <div className="space-y-4">
                    {/* Metric 1: Trust */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="font-bold text-slate-400">Tin Cậy Khách Hàng</span>
                        <span className="font-mono font-black text-white">{scores.trust}/10</span>
                      </div>
                      <div className="h-2.5 bg-white/5 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                          style={{ width: `${scores.trust * 10}%` }}
                        />
                      </div>
                    </div>

                    {/* Metric 2: Speed */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="font-bold text-slate-400">Tốc Độ Phản Ứng</span>
                        <span className="font-mono font-black text-white">{scores.speed}/10</span>
                      </div>
                      <div className="h-2.5 bg-white/5 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-blue-500 rounded-full transition-all duration-500"
                          style={{ width: `${scores.speed * 10}%` }}
                        />
                      </div>
                    </div>

                    {/* Metric 3: Value */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="font-bold text-slate-400">Giá Trị Doanh Thu</span>
                        <span className="font-mono font-black text-white">{scores.value}/10</span>
                      </div>
                      <div className="h-2.5 bg-white/5 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-purple-500 rounded-full transition-all duration-500"
                          style={{ width: `${scores.value * 10}%` }}
                        />
                      </div>
                    </div>

                    {/* Metric 4: Risk */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="font-bold text-slate-400 flex items-center gap-1">
                          Rủi Ro Tích Lũy
                          {scores.risk >= 5 && <AlertTriangle className="w-3 h-3 text-red-500 animate-bounce" />}
                        </span>
                        <span className={`font-mono font-black ${scores.risk >= 5 ? 'text-red-500' : 'text-white'}`}>
                          {scores.risk}/10
                        </span>
                      </div>
                      <div className="h-2.5 bg-white/5 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all duration-500 ${scores.risk >= 5 ? 'bg-red-500' : 'bg-orange-500'}`}
                          style={{ width: `${scores.risk * 10}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Operator Info card */}
                  {selectedRole && (
                    <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-indigo-400">
                        <User className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Chỉ huy chiến dịch</div>
                        <div className="text-xs font-black text-white">{playerName}</div>
                        <div className="text-[10px] text-slate-500">{selectedRole.name}</div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Branch Roadmap Preview */}
                <div className="glass-panel rounded-3xl p-6 shadow-xs">
                  <h4 className="text-xs font-black uppercase tracking-widest text-indigo-400 mb-4 flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-indigo-400" />
                    BẢN ĐỒ CHIẾN LƯỢC 5 BƯỚC
                  </h4>

                  <div className="space-y-3.5">
                    {STORY.map((stepItem) => {
                      const isCompleted = stepItem.step < currentStep.step;
                      const isCurrent = stepItem.step === currentStep.step;
                      const hasChoice = picks.find(p => p.step === stepItem.step);

                      return (
                        <div 
                          key={stepItem.step}
                          className={`flex items-center gap-3 p-2 rounded-xl border transition-all ${
                            isCurrent 
                              ? 'border-indigo-500 bg-indigo-500/10' 
                              : isCompleted 
                                ? 'border-emerald-500/15 bg-emerald-500/5' 
                                : 'border-transparent'
                          }`}
                        >
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black ${
                            isCompleted 
                              ? 'bg-emerald-500 text-white' 
                              : isCurrent 
                                ? 'bg-indigo-500 text-white ring-4 ring-indigo-500/15' 
                                : 'bg-white/5 text-slate-500'
                          }`}>
                            {isCompleted ? '✓' : stepItem.step}
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-white truncate">
                                {stepItem.badge.split(' · ')[0] || `Bước ${stepItem.step}`}
                              </span>
                              {hasChoice && (
                                <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded ${
                                  hasChoice.key === 'A' 
                                    ? 'bg-orange-950/40 text-orange-400' 
                                    : 'bg-indigo-950/40 text-indigo-400'
                                }`}>
                                  Chọn {hasChoice.key}
                                </span>
                              )}
                            </div>
                            <p className="text-[10px] text-slate-400 truncate">
                              {stepItem.title}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* History Log */}
                <div className="glass-panel rounded-3xl p-6 shadow-xs">
                  <h4 className="text-xs font-black uppercase tracking-widest text-indigo-400 mb-3.5">
                    NHẬT KÝ QUYẾT ĐỊNH
                  </h4>

                  <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
                    {picks.length === 0 ? (
                      <p className="text-xs text-slate-400 italic">
                        Chưa có lựa chọn nào được đưa ra. Thương vụ đang ở lằn ranh mong manh...
                      </p>
                    ) : (
                      picks.map((pick, idx) => (
                        <div key={idx} className="p-3 bg-white/5 border border-white/5 rounded-xl space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-extrabold text-slate-400 uppercase">Bước {pick.step}</span>
                            <span className="text-[10px] font-extrabold text-indigo-400 bg-indigo-950/40 px-1.5 py-0.5 rounded">
                              Lựa Chọn {pick.key}
                            </span>
                          </div>
                          <p className="text-[11px] font-bold text-white leading-tight">
                            {pick.title}
                          </p>
                          <p className="text-[10px] text-slate-400 line-clamp-2">
                            {pick.outcome}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>

              </div>
            </motion.div>
          )}

          {/* SCREEN 3: DECISION OUTCOME SHEETS (TRANSITION SCREEN) */}
          {gameState === 'outcome' && lastSelectedChoice && (
            <motion.div 
              key="outcome-screen"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="max-w-3xl mx-auto"
            >
              <div className="glass-panel rounded-3xl shadow-2xl overflow-hidden">
                
                {/* Header Illustration */}
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={STORY[currentStepIndex].image} 
                    alt="Outcome Background"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover blur-xs opacity-70"
                  />
                  <div className="absolute inset-0 bg-[#08090d]/85" />
                  
                  {/* Glowing Core Title */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 text-white">
                    <span className="px-3 py-1 bg-gradient-to-r from-indigo-500 to-purple-600 text-[10px] font-extrabold uppercase tracking-widest rounded-full">
                      HỆ QUẢ QUYẾT ĐỊNH
                    </span>
                    <h3 className="font-display font-black text-xl sm:text-2xl mt-2 tracking-tight">
                      Bạn đã chọn phương án {lastSelectedChoice.key}
                    </h3>
                    <p className="text-xs text-indigo-300 mt-1 italic max-w-lg truncate">
                      "{lastSelectedChoice.title}"
                    </p>
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-8">
                  {/* Impact Text */}
                  <div className="bg-white/5 border border-white/5 p-5 rounded-2xl">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-300 mb-2">
                      KẾT QUẢ ĐẦU CUỐI:
                    </h4>
                    <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-medium">
                      {lastSelectedChoice.outcome}
                    </p>
                  </div>

                  {/* Visual Stats Impact Cards */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 text-center">
                      BIẾN ĐỘNG CHỈ SỐ DOANH NGHIỆP:
                    </h4>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {/* Stat 1: Trust */}
                      <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
                        <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Tin Cậy</span>
                        <span className="block font-display font-black text-xl my-1 text-white">
                          {scores.trust}
                        </span>
                        <span className={`inline-block text-xs font-black px-2 py-0.5 rounded-full ${
                          lastSelectedChoice.scores.trust > 0 
                            ? 'bg-emerald-950/40 text-emerald-400' 
                            : lastSelectedChoice.scores.trust < 0 
                              ? 'bg-red-950/40 text-red-400' 
                              : 'bg-white/5 text-slate-400'
                        }`}>
                          {lastSelectedChoice.scores.trust > 0 ? `+${lastSelectedChoice.scores.trust}` : lastSelectedChoice.scores.trust === 0 ? '0' : lastSelectedChoice.scores.trust}
                        </span>
                      </div>

                      {/* Stat 2: Speed */}
                      <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
                        <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Tốc Độ</span>
                        <span className="block font-display font-black text-xl my-1 text-white">
                          {scores.speed}
                        </span>
                        <span className={`inline-block text-xs font-black px-2 py-0.5 rounded-full ${
                          lastSelectedChoice.scores.speed > 0 
                            ? 'bg-blue-950/40 text-blue-400' 
                            : lastSelectedChoice.scores.speed < 0 
                              ? 'bg-red-950/40 text-red-400' 
                              : 'bg-white/5 text-slate-400'
                        }`}>
                          {lastSelectedChoice.scores.speed > 0 ? `+${lastSelectedChoice.scores.speed}` : lastSelectedChoice.scores.speed === 0 ? '0' : lastSelectedChoice.scores.speed}
                        </span>
                      </div>

                      {/* Stat 3: Value */}
                      <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
                        <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Giá Trị</span>
                        <span className="block font-display font-black text-xl my-1 text-white">
                          {scores.value}
                        </span>
                        <span className={`inline-block text-xs font-black px-2 py-0.5 rounded-full ${
                          lastSelectedChoice.scores.value > 0 
                            ? 'bg-purple-950/40 text-purple-400' 
                            : lastSelectedChoice.scores.value < 0 
                              ? 'bg-red-950/40 text-red-400' 
                              : 'bg-white/5 text-slate-400'
                        }`}>
                          {lastSelectedChoice.scores.value > 0 ? `+${lastSelectedChoice.scores.value}` : lastSelectedChoice.scores.value === 0 ? '0' : lastSelectedChoice.scores.value}
                        </span>
                      </div>

                      {/* Stat 4: Risk */}
                      <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
                        <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Rủi Ro</span>
                        <span className="block font-display font-black text-xl my-1 text-white">
                          {scores.risk}
                        </span>
                        <span className={`inline-block text-xs font-black px-2 py-0.5 rounded-full ${
                          lastSelectedChoice.scores.risk > 0 
                            ? 'bg-orange-950/40 text-orange-400' 
                            : lastSelectedChoice.scores.risk < 0 
                              ? 'bg-emerald-950/40 text-emerald-400' 
                              : 'bg-white/5 text-slate-400'
                        }`}>
                          {lastSelectedChoice.scores.risk > 0 ? `+${lastSelectedChoice.scores.risk}` : lastSelectedChoice.scores.risk === 0 ? '0' : lastSelectedChoice.scores.risk}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Proceed Button */}
                  <div className="pt-2">
                    <button
                      onClick={handleProceedFromOutcome}
                      className="w-full py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold rounded-2xl hover:opacity-95 hover:shadow-[0_0_20px_rgba(99,102,241,0.25)] hover:translate-y-[-1px] transition-all cursor-pointer flex items-center justify-center gap-2"
                    >
                      <span>Tiếp tục tiến trình</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                </div>
              </div>
            </motion.div>
          )}

          {/* SCREEN 4: ENDINGS */}
          {gameState === 'ended' && (
            <motion.div 
              key="ended-screen"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-4xl mx-auto"
            >
              {(() => {
                const ending = getEndingDetails();
                return (
                  <div className="space-y-6">
                    {/* Ending Card */}
                    <div className="glass-panel rounded-3xl overflow-hidden shadow-2xl">
                      <div className="relative h-64 sm:h-80 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-t from-[#08090d] via-slate-950/50 to-transparent z-10" />
                        <img 
                          src={ending.illustration} 
                          alt="Ending illustration"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute bottom-6 left-6 right-6 z-20 text-white">
                          <span className={`px-3 py-1 text-[10px] font-black tracking-widest uppercase rounded-full border border-indigo-500/20 bg-indigo-950/30 text-indigo-400`}>
                            {ending.badge}
                          </span>
                          <h2 className="font-display text-2xl sm:text-4xl font-black mt-3 tracking-tight leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">
                            {ending.title}
                          </h2>
                          <div className="flex items-center gap-2 mt-2">
                            <span className="text-xs text-slate-300 font-bold">Thành tích của bạn:</span>
                            <span className="text-xs px-2.5 py-0.5 bg-indigo-500/20 rounded-md font-extrabold text-indigo-300">
                              {ending.rank}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="p-6 sm:p-8 space-y-6">
                        <div className="space-y-4">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-300">
                            CHI TIẾT KẾT QUẢ THƯƠNG VỤ:
                          </h4>
                          <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-medium">
                            {ending.text}
                          </p>
                        </div>

                        {/* Final Stats */}
                        <div className="bg-white/5 border border-white/5 p-5 rounded-2xl space-y-4">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 text-center">
                            CHỈ SỐ CHUNG CUỘC CỦA CHỈ HUY:
                          </h4>
                          
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            <div className="text-center p-3 bg-white/5 border border-white/10 rounded-xl">
                              <span className="block text-[10px] font-bold text-slate-400 uppercase">Tin Cậy</span>
                              <strong className="text-lg font-black font-display text-white block mt-0.5">{scores.trust}/10</strong>
                            </div>
                            <div className="text-center p-3 bg-white/5 border border-white/10 rounded-xl">
                              <span className="block text-[10px] font-bold text-slate-400 uppercase">Tốc Độ</span>
                              <strong className="text-lg font-black font-display text-white block mt-0.5">{scores.speed}/10</strong>
                            </div>
                            <div className="text-center p-3 bg-white/5 border border-white/10 rounded-xl">
                              <span className="block text-[10px] font-bold text-slate-400 uppercase">Giá Trị</span>
                              <strong className="text-lg font-black font-display text-white block mt-0.5">{scores.value}/10</strong>
                            </div>
                            <div className="text-center p-3 bg-white/5 border border-white/10 rounded-xl">
                              <span className="block text-[10px] font-bold text-slate-400 uppercase">Rủi Ro</span>
                              <strong className="text-lg font-black font-display text-white block mt-0.5">{scores.risk}/10</strong>
                            </div>
                          </div>
                        </div>

                        {/* Specialist Advice */}
                        <div className="border-l-4 border-indigo-500 bg-indigo-500/10 p-5 rounded-r-2xl">
                          <h5 className="text-xs font-black uppercase text-indigo-400 tracking-wider mb-1 flex items-center gap-1.5">
                            <Award className="w-4 h-4" />
                            ĐÁNH GIÁ CHUYÊN MÔN
                          </h5>
                          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
                            {ending.advice}
                          </p>
                        </div>

                        {/* Action buttons */}
                        <div className="flex flex-col sm:flex-row gap-3 pt-2">
                          <button
                            onClick={handleRestart}
                            className="flex-1 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold rounded-2xl hover:opacity-95 shadow-lg shadow-indigo-500/10 hover:translate-y-[-1px] transition-all cursor-pointer flex items-center justify-center gap-2 text-sm sm:text-base"
                          >
                            <RotateCcw className="w-4 h-4" />
                            <span>Chơi lại chiến dịch</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Timeline Log Breakdown */}
                    <div className="glass-panel rounded-3xl p-6 shadow-lg">
                      <h3 className="font-display font-black text-lg text-white mb-4">
                        HÀNH TRÌNH QUYẾT ĐỊNH CỦA {playerName.toUpperCase()}
                      </h3>

                      <div className="space-y-4">
                        {picks.map((pick, index) => (
                          <div 
                            key={index}
                            className="relative pl-6 border-l-2 border-white/10 space-y-1.5 pb-2 last:pb-0"
                          >
                            {/* Dot indicator */}
                            <div className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-indigo-500" />

                            <div className="flex items-center gap-2 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                              <span>Bước {pick.step}</span>
                              <span>•</span>
                              <span>Quyết định {pick.key}</span>
                            </div>

                            <h4 className="font-bold text-sm text-white">
                              {pick.stepTitle}
                            </h4>

                            <div className="bg-white/5 p-4 rounded-xl border border-white/5 text-xs text-slate-300 leading-relaxed">
                              <strong className="text-indigo-300 block mb-1">
                                Lựa chọn của bạn: {pick.title}
                              </strong>
                              {pick.outcome}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* FOOTER */}
      <footer className="relative z-10 py-8 border-t border-white/5 text-center text-xs text-slate-500 font-medium transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4">
          <p>© 2026 Viettel Enterprise Solution Game. Tất cả các quyền được bảo lưu.</p>
          <p className="mt-1 text-[10px] text-slate-500">
            Ứng dụng mô phỏng đào tạo nghiệp vụ tư vấn B2B cao cấp thiết kế bởi AI Studio.
          </p>
        </div>
      </footer>

    </div>
  );
}
