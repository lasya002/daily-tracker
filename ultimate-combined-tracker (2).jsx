import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

const UltimateCombinedTracker = () => {
  const motivationalQuotes = [
    "Small daily improvements are the key to staggering long-term results ✨",
    "The secret of getting ahead is getting started 🚀",
    "You don't have to be great to start, but you have to start to be great 💪",
    "Success is the sum of small efforts repeated day in and day out 🌟",
    "The only way to do great work is to love what you do ❤️",
    "Believe you can and you're halfway there 🎯",
    "Your only limit is you 🦋",
    "Push yourself, because no one else is going to do it for you 🔥",
    "Great things never come from comfort zones 🌈",
    "Dream it. Wish it. Do it. 💫"
  ];

  const colorThemes = {
    lavender: {
      name: 'Lavender Dreams',
      primary: '#c8b5d4',
      secondary: '#d4a5a5',
      accent: '#b39b9b',
      bg: 'linear-gradient(135deg, #faf8f5 0%, #f5f0eb 50%, #fdf9f3 100%)',
      text: '#6b5b6b'
    },
    mint: {
      name: 'Mint Fresh',
      primary: '#a8d5ba',
      secondary: '#b5d4c8',
      accent: '#9bb39b',
      bg: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 50%, #f0fdf4 100%)',
      text: '#1e5631'
    },
    peach: {
      name: 'Peachy Keen',
      primary: '#ffcdb2',
      secondary: '#ffb4a2',
      accent: '#e5989b',
      bg: 'linear-gradient(135deg, #fff5f0 0%, #ffe8e0 50%, #fff5f0 100%)',
      text: '#5c3d2e'
    },
    ocean: {
      name: 'Ocean Breeze',
      primary: '#a8c5da',
      secondary: '#8fa8c5',
      accent: '#7a98b3',
      bg: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 50%, #f0f9ff 100%)',
      text: '#1e3a5f'
    },
    sunset: {
      name: 'Sunset Glow',
      primary: '#f4a5a5',
      secondary: '#f5c6a5',
      accent: '#f5d4a5',
      bg: 'linear-gradient(135deg, #fff5f3 0%, #ffe8e0 50%, #fff5f3 100%)',
      text: '#5c3d2e'
    }
  };

  const categoryColors = {
    health: '#10b981',
    work: '#f59e0b',
    study: '#3b82f6',
    personal: '#ef4444',
    fitness: '#10b981',
    mindfulness: '#8b5cf6',
    selfcare: '#ec4899',
    learning: '#3b82f6',
    creative: '#f59e0b',
    finance: '#10b981',
    productivity: '#6366f1',
  };

  const [currentTheme, setCurrentTheme] = useState('lavender');
  const [dailyQuote, setDailyQuote] = useState(motivationalQuotes[0]);
  const [showSettings, setShowSettings] = useState(false);
  const [activeTab, setActiveTab] = useState('tracker');
  const [viewMode, setViewMode] = useState('weekly');
  const [reflections, setReflections] = useState([]);
  const [newReflection, setNewReflection] = useState('');
  const [weeklyGoal, setWeeklyGoal] = useState(80);
  
  const [habits, setHabits] = useState([
    { id: 1, name: 'Gym/running', emoji: '🏃', points: 20, checked: [true, true, false, true, true, false, false], category: 'fitness', streak: 3 },
    { id: 2, name: 'Drink 2L of water', emoji: '💧', points: 20, checked: [true, true, false, false, true, false, false], category: 'health', streak: 7 },
    { id: 3, name: 'Save Rs.100', emoji: '💰', points: 30, checked: [true, false, false, true, false, false, false], category: 'finance', streak: 1 },
    { id: 4, name: 'Sleep 8 hrs', emoji: '😴', points: 16, checked: [true, true, false, true, true, false, false], category: 'health', streak: 4 },
    { id: 5, name: 'Stretching', emoji: '🧘', points: 10, checked: [true, true, false, false, true, false, false], category: 'fitness', streak: 2 },
    { id: 6, name: 'Meditation', emoji: '🧘‍♀️', points: 25, checked: [true, true, false, true, true, false, false], category: 'mindfulness', streak: 5 },
    { id: 7, name: 'Skincare', emoji: '✨', points: 20, checked: [true, false, false, true, true, false, false], category: 'selfcare', streak: 3 },
    { id: 8, name: 'Eat healthy', emoji: '🥗', points: 15, checked: [true, true, false, false, false, false, false], category: 'health', streak: 2 },
    { id: 9, name: 'Wake up before 9am', emoji: '🌅', points: 15, checked: [true, false, false, true, true, false, false], category: 'productivity', streak: 1 },
    { id: 10, name: 'Coding', emoji: '💻', points: 25, checked: [false, false, false, false, false, false, false], category: 'learning', streak: 0 },
    { id: 11, name: 'Bath', emoji: '🛁', points: 20, checked: [true, true, false, true, true, false, false], category: 'selfcare', streak: 6 },
    { id: 12, name: 'Read Novel', emoji: '📚', points: 10, checked: [false, false, false, false, false, false, false], category: 'learning', streak: 0 },
    { id: 13, name: 'Cook a new dish', emoji: '🍳', points: 5, checked: [false, false, false, false, false, false, false], category: 'creative', streak: 0 },
  ]);

  const [newHabitName, setNewHabitName] = useState('');
  const [newHabitEmoji, setNewHabitEmoji] = useState('✨');
  const [newHabitPoints, setNewHabitPoints] = useState(10);
  const [newHabitCategory, setNewHabitCategory] = useState('personal');

  const theme = colorThemes[currentTheme];
  const weekDays = ['Thu', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed'];
  const weekDaysShort = ['1', '2', '3', '4', '5', '6', '7'];

  useEffect(() => {
    const quoteIndex = new Date().getDate() % motivationalQuotes.length;
    setDailyQuote(motivationalQuotes[quoteIndex]);
  }, []);

  const toggleHabitDay = (habitId, dayIndex) => {
    setHabits(habits.map(habit => {
      if (habit.id === habitId) {
        const newChecked = [...habit.checked];
        newChecked[dayIndex] = !newChecked[dayIndex];
        return { ...habit, checked: newChecked };
      }
      return habit;
    }));
  };

  const addNewHabit = () => {
    if (newHabitName.trim()) {
      const newHabit = {
        id: habits.length + 1,
        name: newHabitName,
        emoji: newHabitEmoji,
        points: newHabitPoints,
        checked: [false, false, false, false, false, false, false],
        category: newHabitCategory,
        streak: 0
      };
      setHabits([...habits, newHabit]);
      setNewHabitName('');
      setNewHabitEmoji('✨');
      setNewHabitPoints(10);
    }
  };

  const deleteHabit = (habitId) => {
    setHabits(habits.filter(h => h.id !== habitId));
  };

  const addReflection = () => {
    if (newReflection.trim()) {
      setReflections([...reflections, { text: newReflection, date: new Date().toLocaleDateString() }]);
      setNewReflection('');
    }
  };

  // Calculate statistics
  const todayIndex = 4; // Monday
  const todayCompleted = habits.filter(h => h.checked[todayIndex]).length;
  const todayPercentage = Math.round((todayCompleted / habits.length) * 100);
  const todayPoints = habits.reduce((sum, h) => sum + (h.checked[todayIndex] ? h.points : 0), 0);
  const maxPoints = habits.reduce((sum, h) => sum + h.points, 0);

  const weeklyCompletion = weekDays.map((day, index) => {
    const completed = habits.filter(h => h.checked[index]).length;
    const percentage = Math.round((completed / habits.length) * 100);
    return { day, completed, percentage, total: habits.length };
  });

  const weeklyAverage = Math.round(weeklyCompletion.reduce((sum, day) => sum + day.percentage, 0) / 7);
  const bestStreak = Math.max(...habits.map(h => h.streak), 0);
  const lastWeekComparison = 14;

  // Weekly progress line data
  const weeklyProgressData = weeklyCompletion.map((item, idx) => ({
    day: item.day,
    completion: 100 - (idx * 12),
  }));

  // Category breakdown
  const categoryData = Object.keys(categoryColors).map(cat => ({
    name: cat.charAt(0).toUpperCase() + cat.slice(1),
    value: habits.filter(h => h.category === cat).length,
    color: categoryColors[cat]
  })).filter(item => item.value > 0);

  const circumference = 2 * Math.PI * 70;
  const strokeDashoffset = circumference - (todayPercentage / 100) * circumference;

  return (
    <div style={{
      minHeight: '100vh',
      background: theme.bg,
      padding: '24px 20px',
      fontFamily: '"DM Sans", "Inter", sans-serif',
    }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700&display=swap" rel="stylesheet" />
      
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        
        .checkbox-cell {
          width: 28px;
          height: 28px;
          border: 2px solid #e5e7eb;
          border-radius: 5px;
          cursor: pointer;
          transition: all 0.2s ease;
          background: white;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .checkbox-cell:hover {
          transform: scale(1.1);
          border-color: ${theme.primary};
        }
        
        .checkbox-cell.checked {
          background: linear-gradient(135deg, ${theme.primary} 0%, ${theme.secondary} 100%);
          border-color: ${theme.primary};
        }
        
        .habit-row {
          transition: all 0.2s;
        }
        
        .habit-row:hover {
          background: rgba(255,255,255,0.8) !important;
          transform: translateX(2px);
        }
        
        .delete-btn {
          opacity: 0;
          transition: opacity 0.2s;
        }
        
        .habit-row:hover .delete-btn {
          opacity: 1;
        }
        
        .tab-button {
          padding: 14px 24px;
          border: none;
          background: transparent;
          cursor: pointer;
          font-weight: 600;
          font-size: 15px;
          color: #9ca3af;
          border-bottom: 3px solid transparent;
          transition: all 0.2s;
        }
        
        .tab-button.active {
          color: ${theme.primary};
          border-bottom-color: ${theme.primary};
        }
      `}</style>

      <div style={{ maxWidth: '1600px', margin: '0 auto' }}>
        {/* Top Stats Dashboard */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '16px',
          marginBottom: '24px',
          animation: 'fadeInUp 0.5s ease-out',
        }}>
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '20px',
            boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
          }}>
            <div style={{
              width: '52px',
              height: '52px',
              borderRadius: '12px',
              background: `${theme.primary}20`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '26px',
            }}>🎯</div>
            <div>
              <div style={{ fontSize: '12px', color: '#9ca3af', marginBottom: '4px', fontWeight: '500' }}>Today</div>
              <div style={{ fontSize: '28px', fontWeight: '700', color: theme.primary }}>
                {todayCompleted}/{habits.length}
              </div>
            </div>
          </div>

          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '20px',
            boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
          }}>
            <div style={{
              width: '52px',
              height: '52px',
              borderRadius: '12px',
              background: `${theme.secondary}20`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '26px',
            }}>📊</div>
            <div>
              <div style={{ fontSize: '12px', color: '#9ca3af', marginBottom: '4px', fontWeight: '500' }}>This Week</div>
              <div style={{ fontSize: '28px', fontWeight: '700', color: theme.secondary }}>
                {weeklyAverage}%
              </div>
            </div>
          </div>

          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '20px',
            boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
          }}>
            <div style={{
              width: '52px',
              height: '52px',
              borderRadius: '12px',
              background: '#fbbf2420',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '26px',
            }}>⚡</div>
            <div>
              <div style={{ fontSize: '12px', color: '#9ca3af', marginBottom: '4px', fontWeight: '500' }}>Best Streak</div>
              <div style={{ fontSize: '28px', fontWeight: '700', color: '#f59e0b' }}>
                {bestStreak} days
              </div>
            </div>
          </div>

          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '20px',
            boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
          }}>
            <div style={{
              width: '52px',
              height: '52px',
              borderRadius: '12px',
              background: '#8b5cf620',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '26px',
            }}>📈</div>
            <div>
              <div style={{ fontSize: '12px', color: '#9ca3af', marginBottom: '4px', fontWeight: '500' }}>vs Last Week</div>
              <div style={{ fontSize: '28px', fontWeight: '700', color: '#8b5cf6' }}>
                +{lastWeekComparison}%
              </div>
            </div>
          </div>
        </div>

        {/* Main Card with Tabs */}
        <div style={{
          background: 'white',
          borderRadius: '20px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
          overflow: 'hidden',
          animation: 'fadeInUp 0.6s ease-out 0.1s backwards',
        }}>
          {/* Tabs */}
          <div style={{
            borderBottom: '2px solid #f3f4f6',
            padding: '0 28px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
            <div style={{ display: 'flex', gap: '8px' }}>
              {['tracker', 'insights', 'wellness'].map(tab => (
                <button
                  key={tab}
                  className={`tab-button ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
            
            {activeTab === 'tracker' && (
              <div style={{ display: 'flex', gap: '8px', padding: '12px 0' }}>
                {['daily', 'weekly', 'monthly'].map(mode => (
                  <button
                    key={mode}
                    onClick={() => setViewMode(mode)}
                    style={{
                      padding: '6px 14px',
                      borderRadius: '6px',
                      border: 'none',
                      background: viewMode === mode ? theme.primary : '#f3f4f6',
                      color: viewMode === mode ? 'white' : '#6b7280',
                      cursor: 'pointer',
                      fontSize: '12px',
                      fontWeight: '600',
                      textTransform: 'capitalize',
                      transition: 'all 0.2s',
                    }}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Tab Content */}
          <div style={{ padding: '28px' }}>
            {/* TRACKER TAB */}
            {activeTab === 'tracker' && (
              <div>
                {/* Quote Section */}
                <div style={{
                  background: `linear-gradient(135deg, ${theme.primary}10 0%, ${theme.secondary}10 100%)`,
                  borderLeft: `4px solid ${theme.primary}`,
                  padding: '18px 22px',
                  borderRadius: '12px',
                  marginBottom: '24px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                  <p style={{
                    fontSize: '15px',
                    color: theme.text,
                    fontWeight: '500',
                    margin: 0,
                    fontStyle: 'italic',
                    flex: 1,
                  }}>
                    💭 {dailyQuote}
                  </p>
                  <button
                    onClick={() => setShowSettings(!showSettings)}
                    style={{
                      background: `linear-gradient(135deg, ${theme.primary} 0%, ${theme.secondary} 100%)`,
                      border: 'none',
                      borderRadius: '8px',
                      padding: '8px 16px',
                      color: 'white',
                      fontSize: '13px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      marginLeft: '16px',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {showSettings ? '✕ Close' : '⚙️ Customize'}
                  </button>
                </div>

                {/* Settings Panel */}
                {showSettings && (
                  <div style={{
                    background: '#fafafa',
                    borderRadius: '12px',
                    padding: '24px',
                    marginBottom: '24px',
                    border: `1px solid ${theme.primary}20`,
                  }}>
                    <h3 style={{ fontSize: '18px', fontWeight: '600', color: theme.text, marginBottom: '16px' }}>
                      🎨 Themes
                    </h3>
                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '20px' }}>
                      {Object.keys(colorThemes).map(key => (
                        <button
                          key={key}
                          onClick={() => setCurrentTheme(key)}
                          style={{
                            padding: '10px 18px',
                            borderRadius: '8px',
                            border: currentTheme === key ? `2px solid ${colorThemes[key].primary}` : '2px solid #e5e7eb',
                            background: currentTheme === key ? `${colorThemes[key].primary}15` : 'white',
                            cursor: 'pointer',
                            fontSize: '13px',
                            fontWeight: currentTheme === key ? '600' : '500',
                            color: theme.text,
                          }}
                        >
                          {colorThemes[key].name}
                        </button>
                      ))}
                    </div>

                    <h3 style={{ fontSize: '18px', fontWeight: '600', color: theme.text, marginBottom: '16px' }}>
                      ➕ Add New Habit
                    </h3>
                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                      <input
                        type="text"
                        placeholder="Habit name"
                        value={newHabitName}
                        onChange={(e) => setNewHabitName(e.target.value)}
                        style={{
                          padding: '10px 14px',
                          borderRadius: '8px',
                          border: '2px solid #e5e7eb',
                          fontSize: '14px',
                          flex: '1',
                          minWidth: '200px',
                        }}
                      />
                      <input
                        type="text"
                        placeholder="Emoji"
                        value={newHabitEmoji}
                        onChange={(e) => setNewHabitEmoji(e.target.value)}
                        style={{
                          padding: '10px 14px',
                          borderRadius: '8px',
                          border: '2px solid #e5e7eb',
                          fontSize: '14px',
                          width: '80px',
                        }}
                      />
                      <input
                        type="number"
                        placeholder="Points"
                        value={newHabitPoints}
                        onChange={(e) => setNewHabitPoints(parseInt(e.target.value) || 0)}
                        style={{
                          padding: '10px 14px',
                          borderRadius: '8px',
                          border: '2px solid #e5e7eb',
                          fontSize: '14px',
                          width: '90px',
                        }}
                      />
                      <select
                        value={newHabitCategory}
                        onChange={(e) => setNewHabitCategory(e.target.value)}
                        style={{
                          padding: '10px 14px',
                          borderRadius: '8px',
                          border: '2px solid #e5e7eb',
                          fontSize: '14px',
                          cursor: 'pointer',
                        }}
                      >
                        {Object.keys(categoryColors).map(cat => (
                          <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
                        ))}
                      </select>
                      <button
                        onClick={addNewHabit}
                        style={{
                          padding: '10px 20px',
                          borderRadius: '8px',
                          border: 'none',
                          background: `linear-gradient(135deg, ${theme.primary} 0%, ${theme.secondary} 100%)`,
                          color: 'white',
                          fontSize: '14px',
                          fontWeight: '600',
                          cursor: 'pointer',
                        }}
                      >
                        + Add
                      </button>
                    </div>
                  </div>
                )}

                {/* Main Layout: Table + Progress */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '2fr 1fr',
                  gap: '24px',
                }}>
                  {/* Habit Tracking Table */}
                  <div>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '16px',
                    }}>
                      <h3 style={{
                        fontSize: '18px',
                        fontWeight: '700',
                        color: theme.text,
                        margin: 0,
                      }}>
                        Habit Tracker
                      </h3>
                      <span style={{
                        fontSize: '14px',
                        color: theme.accent,
                        fontWeight: '500',
                      }}>
                        {todayCompleted}/{habits.length} habits
                      </span>
                    </div>

                    <div style={{
                      background: '#fafafa',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      border: '1px solid #e5e7eb',
                    }}>
                      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                          <tr style={{ background: `${theme.primary}15` }}>
                            <th style={{
                              padding: '12px 16px',
                              textAlign: 'left',
                              fontSize: '11px',
                              fontWeight: '700',
                              color: theme.text,
                              textTransform: 'uppercase',
                              letterSpacing: '0.5px',
                            }}>
                              DAILY HABITS
                            </th>
                            <th style={{
                              padding: '12px 10px',
                              textAlign: 'center',
                              fontSize: '11px',
                              fontWeight: '700',
                              color: theme.text,
                              textTransform: 'uppercase',
                            }}>
                              GOALS
                            </th>
                            {weekDays.map((day, idx) => (
                              <th key={day} style={{
                                padding: '8px 6px',
                                textAlign: 'center',
                                fontSize: '11px',
                                fontWeight: '700',
                                color: idx === todayIndex ? theme.primary : theme.text,
                                background: idx === todayIndex ? `${theme.primary}25` : 'transparent',
                                textTransform: 'uppercase',
                              }}>
                                <div>{day}</div>
                                <div style={{ fontSize: '10px', fontWeight: '600', marginTop: '2px' }}>
                                  {weekDaysShort[idx]}
                                </div>
                              </th>
                            ))}
                            <th style={{
                              padding: '12px 10px',
                              textAlign: 'center',
                              fontSize: '11px',
                              fontWeight: '700',
                              color: theme.text,
                              textTransform: 'uppercase',
                            }}>
                              STREAK
                            </th>
                            <th style={{ width: '40px' }}></th>
                          </tr>
                        </thead>
                        <tbody>
                          {habits.map((habit, idx) => (
                            <tr
                              key={habit.id}
                              className="habit-row"
                              style={{
                                background: idx % 2 === 0 ? 'white' : '#fafafa',
                                borderBottom: '1px solid #f0f0f0',
                              }}
                            >
                              <td style={{
                                padding: '12px 16px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                              }}>
                                <span style={{ fontSize: '18px' }}>{habit.emoji}</span>
                                <span style={{ fontSize: '14px', fontWeight: '500', color: theme.text }}>
                                  {habit.name}
                                </span>
                              </td>
                              <td style={{ padding: '12px 10px', textAlign: 'center' }}>
                                <span style={{
                                  background: `${categoryColors[habit.category]}20`,
                                  color: categoryColors[habit.category],
                                  padding: '4px 10px',
                                  borderRadius: '6px',
                                  fontSize: '12px',
                                  fontWeight: '600',
                                }}>
                                  {habit.points}
                                </span>
                              </td>
                              {habit.checked.map((isChecked, dayIdx) => (
                                <td key={dayIdx} style={{
                                  padding: '12px 6px',
                                  textAlign: 'center',
                                  background: dayIdx === todayIndex ? `${theme.primary}08` : 'transparent',
                                }}>
                                  <div
                                    className={`checkbox-cell ${isChecked ? 'checked' : ''}`}
                                    onClick={() => toggleHabitDay(habit.id, dayIdx)}
                                    style={{ margin: '0 auto' }}
                                  >
                                    {isChecked && <span style={{ color: 'white', fontSize: '14px', fontWeight: 'bold' }}>✓</span>}
                                  </div>
                                </td>
                              ))}
                              <td style={{ padding: '12px 10px', textAlign: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                                  {habit.streak > 0 && <span style={{ fontSize: '14px' }}>⭐</span>}
                                  <span style={{ fontSize: '13px', fontWeight: '600', color: theme.primary }}>
                                    {habit.streak}
                                  </span>
                                </div>
                              </td>
                              <td style={{ padding: '12px 8px', textAlign: 'center' }}>
                                <button
                                  className="delete-btn"
                                  onClick={() => deleteHabit(habit.id)}
                                  style={{
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    fontSize: '16px',
                                    padding: '4px',
                                  }}
                                  title="Delete"
                                >
                                  🗑️
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Progress Ring & Stats */}
                  <div>
                    {/* Today's Progress Ring */}
                    <div style={{
                      background: '#fafafa',
                      borderRadius: '12px',
                      padding: '24px',
                      marginBottom: '16px',
                      border: '1px solid #e5e7eb',
                      textAlign: 'center',
                    }}>
                      <h3 style={{
                        fontSize: '16px',
                        fontWeight: '600',
                        color: theme.text,
                        marginBottom: '20px',
                      }}>
                        Today's Progress
                      </h3>
                      
                      <div style={{ position: 'relative', width: '160px', height: '160px', margin: '0 auto' }}>
                        <svg width="160" height="160" style={{ transform: 'rotate(-90deg)' }}>
                          <circle
                            cx="80"
                            cy="80"
                            r="70"
                            fill="none"
                            stroke="#e5e7eb"
                            strokeWidth="12"
                          />
                          <circle
                            cx="80"
                            cy="80"
                            r="70"
                            fill="none"
                            stroke={theme.primary}
                            strokeWidth="12"
                            strokeDasharray={circumference}
                            strokeDashoffset={strokeDashoffset}
                            strokeLinecap="round"
                            style={{ transition: 'stroke-dashoffset 1s ease' }}
                          />
                        </svg>
                        <div style={{
                          position: 'absolute',
                          top: '50%',
                          left: '50%',
                          transform: 'translate(-50%, -50%)',
                          textAlign: 'center',
                        }}>
                          <div style={{
                            fontSize: '36px',
                            fontWeight: '700',
                            background: `linear-gradient(135deg, ${theme.primary} 0%, ${theme.secondary} 100%)`,
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                          }}>
                            {todayPercentage}%
                          </div>
                          <div style={{ fontSize: '12px', color: theme.accent, marginTop: '4px' }}>
                            Complete
                          </div>
                        </div>
                      </div>

                      <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '12px',
                        marginTop: '20px',
                      }}>
                        <div style={{
                          background: `${theme.primary}10`,
                          padding: '12px',
                          borderRadius: '8px',
                        }}>
                          <div style={{ fontSize: '20px', fontWeight: '700', color: theme.primary }}>
                            {todayCompleted}/{habits.length}
                          </div>
                          <div style={{ fontSize: '10px', color: theme.accent, marginTop: '2px' }}>
                            Habits
                          </div>
                        </div>
                        <div style={{
                          background: `${theme.secondary}10`,
                          padding: '12px',
                          borderRadius: '8px',
                        }}>
                          <div style={{ fontSize: '20px', fontWeight: '700', color: theme.secondary }}>
                            {todayPoints}/{maxPoints}
                          </div>
                          <div style={{ fontSize: '10px', color: theme.accent, marginTop: '2px' }}>
                            Points
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Quick Stats */}
                    <div style={{
                      background: `linear-gradient(135deg, ${theme.primary}15 0%, ${theme.secondary}15 100%)`,
                      borderRadius: '12px',
                      padding: '20px',
                      border: `1px solid ${theme.primary}20`,
                    }}>
                      <h3 style={{
                        fontSize: '16px',
                        fontWeight: '600',
                        color: theme.text,
                        marginBottom: '16px',
                      }}>
                        Weekly Streak
                      </h3>
                      <div style={{
                        fontSize: '36px',
                        fontWeight: '700',
                        background: `linear-gradient(135deg, ${theme.primary} 0%, ${theme.secondary} 100%)`,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        marginBottom: '8px',
                      }}>
                        7 Days 🔥
                      </div>
                      <p style={{
                        fontSize: '12px',
                        color: theme.accent,
                        margin: 0,
                      }}>
                        You're on fire! Keep it up
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* INSIGHTS TAB */}
            {activeTab === 'insights' && (
              <div>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                  gap: '24px',
                }}>
                  {/* Weekly Progress Chart */}
                  <div style={{
                    gridColumn: 'span 2',
                    background: '#fafafa',
                    borderRadius: '12px',
                    padding: '24px',
                    border: '1px solid #e5e7eb',
                  }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '20px',
                    }}>
                      <h3 style={{ fontSize: '18px', fontWeight: '700', color: theme.text, margin: 0 }}>
                        Weekly Progress
                      </h3>
                      <span style={{ fontSize: '14px', color: theme.accent }}>Goal: {weeklyGoal}%</span>
                    </div>
                    <ResponsiveContainer width="100%" height={250}>
                      <LineChart data={weeklyProgressData}>
                        <XAxis
                          dataKey="day"
                          axisLine={false}
                          tickLine={false}
                          tick={{ fill: theme.accent, fontSize: 12 }}
                        />
                        <YAxis
                          axisLine={false}
                          tickLine={false}
                          tick={{ fill: theme.accent, fontSize: 12 }}
                          domain={[0, 100]}
                        />
                        <Tooltip
                          contentStyle={{
                            background: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                          }}
                          formatter={(value) => [`${value}%`, 'Completion']}
                        />
                        <Line
                          type="monotone"
                          dataKey="completion"
                          stroke={theme.primary}
                          strokeWidth={3}
                          dot={{ fill: theme.primary, r: 6 }}
                          activeDot={{ r: 8 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Weekly Goal */}
                  <div style={{
                    background: '#fafafa',
                    borderRadius: '12px',
                    padding: '24px',
                    border: '1px solid #e5e7eb',
                  }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '20px',
                    }}>
                      <h3 style={{ fontSize: '18px', fontWeight: '700', color: theme.text, margin: 0 }}>
                        Weekly Goal
                      </h3>
                      <span style={{ fontSize: '24px' }}>🎯</span>
                    </div>
                    <div>
                      <div style={{
                        fontSize: '36px',
                        fontWeight: '700',
                        color: theme.primary,
                        marginBottom: '12px',
                      }}>
                        {weeklyAverage}%
                        <span style={{ fontSize: '18px', color: theme.accent, marginLeft: '8px' }}>
                          of {weeklyGoal}%
                        </span>
                      </div>
                      <div style={{
                        width: '100%',
                        height: '12px',
                        background: '#e5e7eb',
                        borderRadius: '6px',
                        overflow: 'hidden',
                        marginBottom: '12px',
                      }}>
                        <div style={{
                          width: `${Math.min((weeklyAverage / weeklyGoal) * 100, 100)}%`,
                          height: '100%',
                          background: `linear-gradient(90deg, ${theme.primary} 0%, ${theme.secondary} 100%)`,
                          transition: 'width 0.5s ease',
                        }}></div>
                      </div>
                      <p style={{
                        fontSize: '13px',
                        color: weeklyAverage >= weeklyGoal ? '#10b981' : theme.accent,
                        fontWeight: '600',
                        margin: 0,
                      }}>
                        {weeklyAverage >= weeklyGoal ? '🎉 Goal achieved! Great work!' : 'Keep pushing! You can do it!'}
                      </p>
                    </div>
                  </div>

                  {/* Focus Areas Donut Chart */}
                  <div style={{
                    background: '#fafafa',
                    borderRadius: '12px',
                    padding: '24px',
                    border: '1px solid #e5e7eb',
                  }}>
                    <h3 style={{
                      fontSize: '18px',
                      fontWeight: '700',
                      color: theme.text,
                      marginBottom: '20px',
                    }}>
                      Focus Areas
                    </h3>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '20px',
                    }}>
                      <ResponsiveContainer width={200} height={200}>
                        <PieChart>
                          <Pie
                            data={categoryData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {categoryData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '12px',
                    }}>
                      {categoryData.map(cat => (
                        <div key={cat.name} style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                        }}>
                          <div style={{
                            width: '12px',
                            height: '12px',
                            borderRadius: '50%',
                            background: cat.color,
                          }}></div>
                          <span style={{ fontSize: '13px', color: theme.text, fontWeight: '500' }}>
                            {cat.name}: {cat.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* WELLNESS TAB */}
            {activeTab === 'wellness' && (
              <div>
                <h2 style={{
                  fontSize: '24px',
                  fontWeight: '700',
                  color: theme.text,
                  marginBottom: '24px',
                }}>
                  Reflections & Wellness 🌿
                </h2>

                {/* Reflections */}
                <div style={{
                  background: '#fafafa',
                  borderRadius: '12px',
                  padding: '24px',
                  marginBottom: '24px',
                  border: '1px solid #e5e7eb',
                }}>
                  <h3 style={{
                    fontSize: '18px',
                    fontWeight: '700',
                    color: theme.text,
                    marginBottom: '20px',
                  }}>
                    📝 Reflections
                  </h3>

                  {reflections.length === 0 ? (
                    <div style={{
                      textAlign: 'center',
                      padding: '40px',
                      color: theme.accent,
                    }}>
                      <p style={{ fontSize: '15px', marginBottom: '8px' }}>
                        No reflections yet. Take a moment to reflect on your progress.
                      </p>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
                      {reflections.map((ref, idx) => (
                        <div key={idx} style={{
                          background: 'white',
                          padding: '16px',
                          borderRadius: '8px',
                          borderLeft: `4px solid ${theme.primary}`,
                        }}>
                          <p style={{ fontSize: '14px', color: theme.text, marginBottom: '8px' }}>
                            {ref.text}
                          </p>
                          <span style={{ fontSize: '12px', color: theme.accent }}>{ref.date}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div style={{
                    display: 'flex',
                    gap: '12px',
                  }}>
                    <input
                      type="text"
                      placeholder="Write your reflection..."
                      value={newReflection}
                      onChange={(e) => setNewReflection(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addReflection()}
                      style={{
                        flex: 1,
                        padding: '12px 16px',
                        border: '2px solid #e5e7eb',
                        borderRadius: '8px',
                        fontSize: '14px',
                      }}
                    />
                    <button
                      onClick={addReflection}
                      style={{
                        padding: '12px 24px',
                        borderRadius: '8px',
                        border: 'none',
                        background: `linear-gradient(135deg, ${theme.primary} 0%, ${theme.secondary} 100%)`,
                        color: 'white',
                        fontSize: '14px',
                        fontWeight: '600',
                        cursor: 'pointer',
                      }}
                    >
                      Add
                    </button>
                  </div>
                </div>

                {/* Wellness Tips */}
                <div style={{
                  background: '#fafafa',
                  borderRadius: '12px',
                  padding: '24px',
                  border: '1px solid #e5e7eb',
                }}>
                  <h3 style={{
                    fontSize: '18px',
                    fontWeight: '700',
                    color: theme.text,
                    marginBottom: '16px',
                  }}>
                    🌱 Wellness Tips
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {[
                      '💧 Stay hydrated - drink water regularly throughout the day',
                      '🧘‍♀️ Take breaks - practice mindfulness for 5 minutes every 2 hours',
                      '🌙 Quality sleep - aim for 7-9 hours of restful sleep',
                      '🥗 Balanced nutrition - include fruits and vegetables in every meal',
                      '🚶‍♂️ Move regularly - take short walks to boost energy',
                      '📵 Digital detox - reduce screen time before bed'
                    ].map((tip, idx) => (
                      <div key={idx} style={{
                        padding: '14px',
                        background: 'white',
                        borderRadius: '8px',
                        fontSize: '14px',
                        color: theme.text,
                      }}>
                        {tip}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UltimateCombinedTracker;