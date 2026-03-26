import React, { useState, useEffect } from 'react';
import './TaskCalendar.css';

function TaskCalendar({ totalTasks }) {
    const today = new Date();

    // State
    const [currentMonth, setCurrentMonth] = useState(today.getMonth());
    const [currentYear, setCurrentYear] = useState(today.getFullYear());
    const [calendarData, setCalendarData] = useState({});
    const [hoveredDay, setHoveredDay] = useState(null);

    // Load saved data from localStorage
    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem('taskCalendar') || '{}');
        setCalendarData(saved);
    }, []);

    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    // Build calendar grid
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

    const getDateKey = (day) =>
        `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

    const getDayStatus = (day) => {
        const key = getDateKey(day);
        const entry = calendarData[key];
        if (!entry) return 'empty';
        if (entry.completed >= totalTasks) return 'full';
        if (entry.completed > 0) return 'partial';
        return 'empty';
    };

    const isToday = (day) => getDateKey(day) === todayStr;

    const isPast = (day) => {
        const d = new Date(currentYear, currentMonth, day);
        d.setHours(0, 0, 0, 0);
        const t = new Date(); t.setHours(0, 0, 0, 0);
        return d < t;
    };

    const goToPrevMonth = () => {
        if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(y => y - 1); }
        else setCurrentMonth(m => m - 1);
    };

    const goToNextMonth = () => {
        if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(y => y + 1); }
        else setCurrentMonth(m => m + 1);
    };

    // Render reminder for today if incomplete
    const todayEntry = calendarData[todayStr];
    const todayCompleted = todayEntry ? todayEntry.completed : 0;
    const allDoneToday = todayCompleted >= totalTasks;

    // Cells
    const cells = [];
    for (let i = 0; i < firstDay; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);

    return (
        <div className="calendar-wrapper">
            <div className="calendar-header-row">
                <button className="cal-nav-btn" onClick={goToPrevMonth}>‹</button>
                <h3 className="cal-month-title">{monthNames[currentMonth]} {currentYear}</h3>
                <button className="cal-nav-btn" onClick={goToNextMonth}>›</button>
            </div>

            {/* Today's status banner */}
            <div className={`cal-status-banner ${allDoneToday ? 'success' : 'reminder'}`}>
                {allDoneToday ? (
                    <span>🏆 Amazing! You completed all {totalTasks} tasks today! Keep it up! 🌟</span>
                ) : (
                    <span>
                        📅 Today: <strong>{todayCompleted}/{totalTasks}</strong> tasks done.{' '}
                        {todayCompleted === 0
                            ? "Don't forget to do your tasks today, champ! 💪"
                            : `Just ${totalTasks - todayCompleted} more to go — you're almost there! 🚀`}
                    </span>
                )}
            </div>

            <div className="cal-day-names">
                {dayNames.map(d => <div key={d} className="cal-day-name">{d}</div>)}
            </div>

            <div className="cal-grid">
                {cells.map((day, idx) => {
                    if (!day) return <div key={`empty-${idx}`} className="cal-cell empty" />;
                    const status = getDayStatus(day);
                    const todayClass = isToday(day) ? 'today' : '';
                    const pastClass = isPast(day) && !isToday(day) ? 'past' : '';
                    const entry = calendarData[getDateKey(day)];
                    return (
                        <div
                            key={day}
                            className={`cal-cell ${status} ${todayClass} ${pastClass}`}
                            onMouseEnter={() => setHoveredDay(day)}
                            onMouseLeave={() => setHoveredDay(null)}
                        >
                            <span className="cal-day-num">{day}</span>
                            {status === 'full' && <span className="cal-dot">✅</span>}
                            {status === 'partial' && <span className="cal-dot">⭐</span>}
                            {status === 'empty' && isPast(day) && !isToday(day) && (
                                <span className="cal-dot missed">❗</span>
                            )}

                            {/* Tooltip */}
                            {hoveredDay === day && (
                                <div className="cal-tooltip">
                                    {entry ? (
                                        entry.completed >= totalTasks
                                            ? `🏆 All ${totalTasks} tasks done!`
                                            : `⭐ ${entry.completed}/${totalTasks} tasks done`
                                    ) : isPast(day) && !isToday(day)
                                        ? "❗ No tasks done — try harder tomorrow!"
                                        : isToday(day)
                                            ? "📅 Today — let's get going!"
                                            : "Future day"}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Legend */}
            <div className="cal-legend">
                <span className="legend-item"><span className="legend-dot full" />All done</span>
                <span className="legend-item"><span className="legend-dot partial" />Partial</span>
                <span className="legend-item"><span className="legend-dot missed" />Missed</span>
                <span className="legend-item"><span className="legend-dot today-dot" />Today</span>
            </div>
        </div>
    );
}

export default TaskCalendar;
