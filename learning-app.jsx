import React, { useState, useEffect, useRef } from 'react';
import { Upload, Play, Pause, RotateCcw, Bell, Calendar, MessageSquare, Trophy, Music, Brain, FileText, Award, Flame, Users, BookOpen, Clock, Link as LinkIcon, Volume2, ChevronRight, Settings, Download, Share2, Heart, Star } from 'lucide-react';

// ===========================
// UTILITY FUNCTIONS
// ===========================

const formatTime = (seconds) => {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  if (hrs > 0) {
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

const playSound = () => {
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  oscillator.frequency.value = 800;
  oscillator.type = 'sine';
  gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
  
  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + 0.5);
};

// ===========================
// DEEP WORK COMPONENT
// ===========================

const DeepWorkSpace = () => {
  const [timerMode, setTimerMode] = useState('pomodoro'); // pomodoro, countdown, stopwatch
  const [seconds, setSeconds] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [customMinutes, setCustomMinutes] = useState(25);
  
  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setSeconds(prev => {
          if (timerMode === 'stopwatch') {
            return prev + 1;
          } else {
            if (prev <= 1) {
              playSound();
              setIsRunning(false);
              return 0;
            }
            return prev - 1;
          }
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, timerMode]);
  
  const resetTimer = () => {
    setIsRunning(false);
    if (timerMode === 'pomodoro') setSeconds(25 * 60);
    else if (timerMode === 'countdown') setSeconds(customMinutes * 60);
    else setSeconds(0);
  };
  
  const setPomodoro = (mins) => {
    setSeconds(mins * 60);
    setIsRunning(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Brain className="text-purple-600" />
        Deep Work Space
      </h2>
      
      {/* Google Meet Link */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <LinkIcon className="text-blue-600" size={24} />
            <div>
              <p className="font-semibold text-gray-800">Phòng học trực tuyến</p>
              <p className="text-sm text-gray-600">Tham gia cùng nhóm học tập</p>
            </div>
          </div>
          <a 
            href="https://meet.google.com/qio-qcpz-vqa" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
          >
            Tham gia Meet
            <ChevronRight size={16} />
          </a>
        </div>
      </div>
      
      {/* Timer Mode Selection */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => { setTimerMode('pomodoro'); setSeconds(25 * 60); setIsRunning(false); }}
          className={`flex-1 py-2 rounded ${timerMode === 'pomodoro' ? 'bg-purple-600 text-white' : 'bg-gray-200'}`}
        >
          Pomodoro
        </button>
        <button
          onClick={() => { setTimerMode('countdown'); setSeconds(customMinutes * 60); setIsRunning(false); }}
          className={`flex-1 py-2 rounded ${timerMode === 'countdown' ? 'bg-purple-600 text-white' : 'bg-gray-200'}`}
        >
          Đếm ngược
        </button>
        <button
          onClick={() => { setTimerMode('stopwatch'); setSeconds(0); setIsRunning(false); }}
          className={`flex-1 py-2 rounded ${timerMode === 'stopwatch' ? 'bg-purple-600 text-white' : 'bg-gray-200'}`}
        >
          Bấm giờ
        </button>
      </div>
      
      {/* Pomodoro Presets */}
      {timerMode === 'pomodoro' && (
        <div className="flex gap-2 mb-4">
          <button onClick={() => setPomodoro(25)} className="px-3 py-1 bg-green-100 rounded hover:bg-green-200">25 phút</button>
          <button onClick={() => setPomodoro(5)} className="px-3 py-1 bg-blue-100 rounded hover:bg-blue-200">5 phút</button>
          <button onClick={() => setPomodoro(15)} className="px-3 py-1 bg-yellow-100 rounded hover:bg-yellow-200">15 phút</button>
        </div>
      )}
      
      {/* Custom Countdown Input */}
      {timerMode === 'countdown' && (
        <div className="mb-4">
          <input
            type="number"
            value={customMinutes}
            onChange={(e) => setCustomMinutes(Math.max(1, parseInt(e.target.value) || 1))}
            className="border rounded px-3 py-2 w-32 mr-2"
            placeholder="Phút"
          />
          <button
            onClick={() => setSeconds(customMinutes * 60)}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Đặt thời gian
          </button>
        </div>
      )}
      
      {/* Timer Display */}
      <div className="text-6xl font-bold text-center my-8 text-purple-600">
        {formatTime(seconds)}
      </div>
      
      {/* Timer Controls */}
      <div className="flex gap-4 justify-center">
        <button
          onClick={() => setIsRunning(!isRunning)}
          className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 flex items-center gap-2"
        >
          {isRunning ? <Pause size={20} /> : <Play size={20} />}
          {isRunning ? 'Tạm dừng' : 'Bắt đầu'}
        </button>
        <button
          onClick={resetTimer}
          className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 flex items-center gap-2"
        >
          <RotateCcw size={20} />
          Đặt lại
        </button>
      </div>
    </div>
  );
};

// ===========================
// SCHEDULE COMPONENT
// ===========================

const ScheduleManager = () => {
  const [schedules, setSchedules] = useState([
    { id: 1, time: '09:00', title: 'Học Toán', active: true },
    { id: 2, time: '14:00', title: 'Học Tiếng Anh', active: true },
  ]);
  const [newTime, setNewTime] = useState('');
  const [newTitle, setNewTitle] = useState('');
  
  const addSchedule = () => {
    if (newTime && newTitle) {
      setSchedules([...schedules, {
        id: Date.now(),
        time: newTime,
        title: newTitle,
        active: true
      }]);
      setNewTime('');
      setNewTitle('');
    }
  };
  
  const deleteSchedule = (id) => {
    setSchedules(schedules.filter(s => s.id !== id));
  };
  
  useEffect(() => {
    const checkSchedules = setInterval(() => {
      const now = new Date();
      const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      
      schedules.forEach(schedule => {
        if (schedule.time === currentTime && schedule.active) {
          playSound();
          alert(`⏰ Nhắc nhở: ${schedule.title}`);
        }
      });
    }, 30000); // Check every 30 seconds
    
    return () => clearInterval(checkSchedules);
  }, [schedules]);
  
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Calendar className="text-blue-600" />
        Thời gian biểu
      </h2>
      
      <div className="mb-4 flex gap-2">
        <input
          type="time"
          value={newTime}
          onChange={(e) => setNewTime(e.target.value)}
          className="border rounded px-3 py-2"
        />
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Hoạt động..."
          className="border rounded px-3 py-2 flex-1"
        />
        <button
          onClick={addSchedule}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Thêm
        </button>
      </div>
      
      <div className="space-y-2">
        {schedules.map(schedule => (
          <div key={schedule.id} className="flex items-center justify-between bg-gray-50 p-3 rounded">
            <div className="flex items-center gap-3">
              <Bell className="text-blue-600" size={20} />
              <span className="font-semibold">{schedule.time}</span>
              <span>{schedule.title}</span>
            </div>
            <button
              onClick={() => deleteSchedule(schedule.id)}
              className="text-red-600 hover:text-red-800"
            >
              Xóa
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// ===========================
// AI DOCUMENT PROCESSOR
// ===========================

const AIDocumentProcessor = () => {
  const [file, setFile] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState(null);
  const [isReading, setIsReading] = useState(false);
  const speechRef = useRef(null);
  
  const processDocument = async () => {
    if (!file) return;
    
    setProcessing(true);
    
    try {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const content = e.target.result;
        
        // Call Anthropic API
        const response = await fetch("https://api.anthropic.com/v1/messages", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: "claude-sonnet-4-20250514",
            max_tokens: 1000,
            messages: [
              {
                role: "user",
                content: `Phân tích tài liệu học tập này và trả về JSON với cấu trúc:
{
  "summary": "Tóm tắt ngắn gọn nội dung",
  "keyPoints": ["Ý chính 1", "Ý chính 2", "Ý chính 3"],
  "questions": ["Câu hỏi 1?", "Câu hỏi 2?", "Câu hỏi 3?"],
  "mindmap": {
    "central": "Chủ đề chính",
    "branches": [
      {"topic": "Chủ đề phụ 1", "subtopics": ["Chi tiết 1", "Chi tiết 2"]},
      {"topic": "Chủ đề phụ 2", "subtopics": ["Chi tiết 1", "Chi tiết 2"]}
    ]
  }
}

Nội dung tài liệu:
${content.substring(0, 3000)}`
              }
            ],
          })
        });
        
        const data = await response.json();
        const textContent = data.content.find(c => c.type === "text")?.text || "";
        
        // Parse JSON from response
        const jsonMatch = textContent.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          setResult(parsed);
        }
        
        setProcessing(false);
      };
      
      reader.readAsText(file);
    } catch (error) {
      console.error("Error processing document:", error);
      setProcessing(false);
    }
  };
  
  const readContent = () => {
    if (!result) return;
    
    if (isReading && speechRef.current) {
      window.speechSynthesis.cancel();
      setIsReading(false);
      return;
    }
    
    const text = `${result.summary}. ${result.keyPoints.join('. ')}`;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'vi-VN';
    utterance.rate = 0.9;
    
    utterance.onend = () => setIsReading(false);
    
    speechRef.current = utterance;
    window.speechSynthesis.speak(utterance);
    setIsReading(true);
  };
  
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <FileText className="text-green-600" />
        Trợ lý AI - Xử lý tài liệu
      </h2>
      
      <div className="mb-4">
        <input
          type="file"
          accept=".txt,.pdf,.doc,.docx"
          onChange={(e) => setFile(e.target.files[0])}
          className="border rounded px-3 py-2 w-full"
        />
        <button
          onClick={processDocument}
          disabled={!file || processing}
          className="mt-2 bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 disabled:bg-gray-400 flex items-center gap-2"
        >
          <Upload size={20} />
          {processing ? 'Đang xử lý...' : 'Phân tích tài liệu'}
        </button>
      </div>
      
      {result && (
        <div className="space-y-4">
          {/* Summary */}
          <div className="bg-blue-50 p-4 rounded">
            <h3 className="font-bold mb-2">📝 Tóm tắt</h3>
            <p>{result.summary}</p>
          </div>
          
          {/* Key Points */}
          <div className="bg-yellow-50 p-4 rounded">
            <h3 className="font-bold mb-2">💡 Ý chính</h3>
            <ul className="list-disc list-inside space-y-1">
              {result.keyPoints.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>
          
          {/* Practice Questions */}
          <div className="bg-purple-50 p-4 rounded">
            <h3 className="font-bold mb-2">❓ Câu hỏi ôn tập</h3>
            <ol className="list-decimal list-inside space-y-1">
              {result.questions.map((q, i) => (
                <li key={i}>{q}</li>
              ))}
            </ol>
          </div>
          
          {/* Mindmap */}
          <div className="bg-green-50 p-4 rounded">
            <h3 className="font-bold mb-2">🗺️ Sơ đồ tư duy</h3>
            <div className="text-center">
              <div className="inline-block bg-green-600 text-white px-4 py-2 rounded-lg font-bold mb-4">
                {result.mindmap.central}
              </div>
              <div className="grid grid-cols-2 gap-4">
                {result.mindmap.branches.map((branch, i) => (
                  <div key={i} className="bg-white p-3 rounded border-2 border-green-300">
                    <div className="font-semibold mb-2">{branch.topic}</div>
                    <ul className="text-sm space-y-1">
                      {branch.subtopics.map((sub, j) => (
                        <li key={j}>• {sub}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Virtual Lecturer */}
          <button
            onClick={readContent}
            className="w-full bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 flex items-center justify-center gap-2"
          >
            <Volume2 size={20} />
            {isReading ? 'Dừng đọc' : 'Giảng viên ảo - Đọc nội dung'}
          </button>
        </div>
      )}
    </div>
  );
};

// ===========================
// AI COACH CHATBOT
// ===========================

const AICoach = () => {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Chào bạn! Tôi là AI Coach - trợ lý học tập và tư vấn hướng nghiệp của bạn. Bạn cần hỗ trợ gì hôm nay?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const API_KEY = 'AIzaSyCgpgNf54dCp5YN5U33-H2pcxqtxByyoy8';
  
  const sendMessage = async () => {
    if (!input.trim()) return;
    
    const userMessage = { role: 'user', content: input };
    setMessages([...messages, userMessage]);
    setInput('');
    setLoading(true);
    
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `Bạn là một AI Coach - huấn luyện viên học tập và tư vấn hướng nghiệp. Hãy trả lời câu hỏi sau một cách hữu ích, động viên và chuyên nghiệp: ${input}`
            }]
          }]
        })
      });
      
      const data = await response.json();
      const aiResponse = data.candidates?.[0]?.content?.parts?.[0]?.text || 'Xin lỗi, tôi không thể trả lời lúc này.';
      
      setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }]);
    } catch (error) {
      console.error('Error:', error);
      setMessages(prev => [...prev, { role: 'assistant', content: 'Đã xảy ra lỗi. Vui lòng thử lại.' }]);
    }
    
    setLoading(false);
  };
  
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <MessageSquare className="text-pink-600" />
        AI Coach - Huấn luyện viên học tập
      </h2>
      
      <div className="h-96 overflow-y-auto mb-4 border rounded p-4 space-y-3">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs px-4 py-2 rounded-lg ${
              msg.role === 'user' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-200 text-gray-800'
            }`}>
              {msg.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-200 px-4 py-2 rounded-lg">
              Đang suy nghĩ...
            </div>
          </div>
        )}
      </div>
      
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="Đặt câu hỏi cho AI Coach..."
          className="flex-1 border rounded px-3 py-2"
        />
        <button
          onClick={sendMessage}
          disabled={loading}
          className="bg-pink-600 text-white px-6 py-2 rounded hover:bg-pink-700 disabled:bg-gray-400"
        >
          Gửi
        </button>
      </div>
    </div>
  );
};

// ===========================
// COMMUNITY FORUM
// ===========================

const CommunityForum = () => {
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: 'Nguyễn Văn A',
      title: 'Chia sẻ phương pháp học Toán hiệu quả',
      content: 'Mình muốn chia sẻ một số tips học Toán mà mình thấy hiệu quả...',
      likes: 15,
      comments: 3,
      time: '2 giờ trước'
    }
  ]);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  
  const addPost = () => {
    if (newTitle && newContent) {
      setPosts([{
        id: Date.now(),
        author: 'Bạn',
        title: newTitle,
        content: newContent,
        likes: 0,
        comments: 0,
        time: 'Vừa xong'
      }, ...posts]);
      setNewTitle('');
      setNewContent('');
    }
  };
  
  const likePost = (id) => {
    setPosts(posts.map(post => 
      post.id === id ? {...post, likes: post.likes + 1} : post
    ));
  };
  
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Users className="text-orange-600" />
        Diễn đàn cộng đồng
      </h2>
      
      <div className="mb-6 bg-gray-50 p-4 rounded">
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Tiêu đề bài viết..."
          className="w-full border rounded px-3 py-2 mb-2"
        />
        <textarea
          value={newContent}
          onChange={(e) => setNewContent(e.target.value)}
          placeholder="Nội dung bài viết..."
          className="w-full border rounded px-3 py-2 mb-2 h-24"
        />
        <button
          onClick={addPost}
          className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700"
        >
          Đăng bài
        </button>
      </div>
      
      <div className="space-y-4">
        {posts.map(post => (
          <div key={post.id} className="border rounded p-4 hover:shadow-md transition">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-bold text-lg">{post.title}</h3>
                <p className="text-sm text-gray-600">bởi {post.author} • {post.time}</p>
              </div>
            </div>
            <p className="text-gray-700 mb-3">{post.content}</p>
            <div className="flex gap-4 text-sm text-gray-600">
              <button
                onClick={() => likePost(post.id)}
                className="flex items-center gap-1 hover:text-red-600"
              >
                <Heart size={16} />
                {post.likes} Thích
              </button>
              <button className="flex items-center gap-1 hover:text-blue-600">
                <MessageSquare size={16} />
                {post.comments} Bình luận
              </button>
              <button className="flex items-center gap-1 hover:text-green-600">
                <Share2 size={16} />
                Chia sẻ
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ===========================
// GAMIFICATION SYSTEM
// ===========================

const GamificationSystem = () => {
  const [userStats, setUserStats] = useState({
    xp: 1250,
    level: 5,
    streak: 7,
    achievements: [
      { id: 1, name: 'Người mới', icon: '🌟', unlocked: true },
      { id: 2, name: 'Học 7 ngày liên tục', icon: '🔥', unlocked: true },
      { id: 3, name: 'Hoàn thành 10 bài học', icon: '📚', unlocked: true },
      { id: 4, name: 'Đạt 1000 XP', icon: '⭐', unlocked: true },
      { id: 5, name: 'Master', icon: '👑', unlocked: false },
    ]
  });
  
  const [leaderboard] = useState([
    { rank: 1, name: 'Trần Thị B', xp: 2500, streak: 15 },
    { rank: 2, name: 'Lê Văn C', xp: 2100, streak: 12 },
    { rank: 3, name: 'Bạn', xp: 1250, streak: 7 },
    { rank: 4, name: 'Phạm Thị D', xp: 980, streak: 5 },
    { rank: 5, name: 'Hoàng Văn E', xp: 750, streak: 4 },
  ]);
  
  const addXP = (amount) => {
    setUserStats(prev => ({
      ...prev,
      xp: prev.xp + amount,
      level: Math.floor((prev.xp + amount) / 250) + 1
    }));
  };
  
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Trophy className="text-yellow-600" />
        Hệ thống Gamification
      </h2>
      
      {/* User Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-gradient-to-br from-purple-500 to-purple-700 text-white rounded-lg p-4 text-center">
          <Star size={32} className="mx-auto mb-2" />
          <div className="text-3xl font-bold">{userStats.xp}</div>
          <div className="text-sm">Điểm XP</div>
          <div className="text-xs mt-1">Level {userStats.level}</div>
        </div>
        
        <div className="bg-gradient-to-br from-orange-500 to-red-600 text-white rounded-lg p-4 text-center">
          <Flame size={32} className="mx-auto mb-2" />
          <div className="text-3xl font-bold">{userStats.streak}</div>
          <div className="text-sm">Ngày streak</div>
          <div className="text-xs mt-1">Học liên tục</div>
        </div>
        
        <div className="bg-gradient-to-br from-blue-500 to-blue-700 text-white rounded-lg p-4 text-center">
          <Award size={32} className="mx-auto mb-2" />
          <div className="text-3xl font-bold">{userStats.achievements.filter(a => a.unlocked).length}</div>
          <div className="text-sm">Thành tích</div>
          <div className="text-xs mt-1">Đã mở khóa</div>
        </div>
      </div>
      
      {/* Quick XP Actions */}
      <div className="mb-6 bg-gray-50 p-4 rounded">
        <h3 className="font-bold mb-2">Kiếm XP nhanh:</h3>
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => addXP(10)}
            className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 text-sm"
          >
            Hoàn thành bài tập +10 XP
          </button>
          <button
            onClick={() => addXP(25)}
            className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 text-sm"
          >
            Học 25 phút +25 XP
          </button>
          <button
            onClick={() => addXP(50)}
            className="bg-purple-600 text-white px-3 py-1 rounded hover:bg-purple-700 text-sm"
          >
            Đăng bài diễn đàn +50 XP
          </button>
        </div>
      </div>
      
      {/* Achievements */}
      <div className="mb-6">
        <h3 className="font-bold mb-3">🏆 Huy chương & Thành tích</h3>
        <div className="grid grid-cols-2 gap-3">
          {userStats.achievements.map(achievement => (
            <div
              key={achievement.id}
              className={`p-3 rounded border-2 ${
                achievement.unlocked
                  ? 'bg-yellow-50 border-yellow-400'
                  : 'bg-gray-100 border-gray-300 opacity-50'
              }`}
            >
              <div className="text-3xl mb-1">{achievement.icon}</div>
              <div className="font-semibold text-sm">{achievement.name}</div>
              <div className="text-xs text-gray-600">
                {achievement.unlocked ? '✓ Đã mở khóa' : '🔒 Chưa mở khóa'}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Leaderboard */}
      <div>
        <h3 className="font-bold mb-3">📊 Bảng xếp hạng</h3>
        <div className="space-y-2">
          {leaderboard.map(user => (
            <div
              key={user.rank}
              className={`flex items-center justify-between p-3 rounded ${
                user.name === 'Bạn'
                  ? 'bg-blue-100 border-2 border-blue-400'
                  : 'bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                  user.rank === 1 ? 'bg-yellow-400 text-yellow-900' :
                  user.rank === 2 ? 'bg-gray-300 text-gray-700' :
                  user.rank === 3 ? 'bg-orange-400 text-orange-900' :
                  'bg-gray-200'
                }`}>
                  {user.rank}
                </div>
                <div>
                  <div className="font-semibold">{user.name}</div>
                  <div className="text-sm text-gray-600 flex items-center gap-2">
                    <span>🔥 {user.streak} ngày</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-purple-600">{user.xp} XP</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ===========================
// FOCUS MUSIC PLAYER
// ===========================

const FocusMusicPlayer = () => {
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const tracks = [
    { id: 1, name: 'Lofi Beats', url: 'https://www.youtube.com/watch?v=jfKfPfyJRdk', type: 'lofi' },
    { id: 2, name: 'Rain Sounds', url: 'https://www.youtube.com/watch?v=q76bMs-NwRk', type: 'rain' },
    { id: 3, name: 'White Noise', url: 'https://www.youtube.com/watch?v=nMfPqeZjc2c', type: 'white' },
    { id: 4, name: 'Study Jazz', url: 'https://www.youtube.com/watch?v=Dx5qFachd3A', type: 'jazz' },
  ];
  
  const playTrack = (track) => {
    setCurrentTrack(track);
    setIsPlaying(true);
  };
  
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Music className="text-indigo-600" />
        Nhạc tập trung
      </h2>
      
      {currentTrack && (
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg p-4 mb-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm opacity-80">Đang phát</div>
              <div className="font-bold text-lg">{currentTrack.name}</div>
            </div>
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="bg-white text-indigo-600 p-3 rounded-full hover:scale-110 transition"
            >
              {isPlaying ? <Pause size={24} /> : <Play size={24} />}
            </button>
          </div>
        </div>
      )}
      
      <div className="grid grid-cols-2 gap-3">
        {tracks.map(track => (
          <button
            key={track.id}
            onClick={() => playTrack(track)}
            className={`p-4 rounded-lg border-2 hover:shadow-md transition ${
              currentTrack?.id === track.id
                ? 'bg-indigo-100 border-indigo-400'
                : 'bg-gray-50 border-gray-200'
            }`}
          >
            <Music size={32} className="mx-auto mb-2 text-indigo-600" />
            <div className="font-semibold">{track.name}</div>
          </button>
        ))}
      </div>
      
      <div className="mt-4 text-sm text-gray-600 text-center">
        <p>💡 Mẹo: Nghe nhạc lofi hoặc white noise giúp tăng tập trung khi học</p>
      </div>
    </div>
  );
};

// ===========================
// MAIN APP
// ===========================

const LearningApp = () => {
  const [activeTab, setActiveTab] = useState('deepwork');
  
  const tabs = [
    { id: 'deepwork', name: 'Deep Work', icon: Brain },
    { id: 'schedule', name: 'Thời gian biểu', icon: Calendar },
    { id: 'document', name: 'Xử lý tài liệu', icon: FileText },
    { id: 'coach', name: 'AI Coach', icon: MessageSquare },
    { id: 'community', name: 'Cộng đồng', icon: Users },
    { id: 'gamification', name: 'Thành tích', icon: Trophy },
    { id: 'music', name: 'Nhạc', icon: Music },
  ];
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto p-4">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h1 className="text-4xl font-bold text-center bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            🎓 Nền tảng học tập thông minh
          </h1>
          <p className="text-center text-gray-600">
            Học tập hiệu quả với AI, Gamification và Cộng đồng
          </p>
        </div>
        
        {/* Navigation */}
        <div className="bg-white rounded-lg shadow-lg p-4 mb-6">
          <div className="flex gap-2 overflow-x-auto">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md'
                      : 'bg-gray-100 hover:bg-gray-200'
                  }`}
                >
                  <Icon size={20} />
                  {tab.name}
                </button>
              );
            })}
          </div>
        </div>
        
        {/* Content */}
        <div>
          {activeTab === 'deepwork' && <DeepWorkSpace />}
          {activeTab === 'schedule' && <ScheduleManager />}
          {activeTab === 'document' && <AIDocumentProcessor />}
          {activeTab === 'coach' && <AICoach />}
          {activeTab === 'community' && <CommunityForum />}
          {activeTab === 'gamification' && <GamificationSystem />}
          {activeTab === 'music' && <FocusMusicPlayer />}
        </div>
        
        {/* Footer */}
        <div className="mt-6 text-center text-gray-600 text-sm">
          <p>Made with ❤️ for students | Powered by AI</p>
        </div>
      </div>
    </div>
  );
};

export default LearningApp;
