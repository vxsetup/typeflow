import { useState, useCallback, useRef, useEffect } from 'react';
export const useTypingEngine = ({ text, mode, language, onComplete }) => {
    const [chars, setChars] = useState(() => text.split('').map(char => ({ char, status: 'pending' })));
    const [currentIndex, setCurrentIndex] = useState(0);
    const [startTime, setStartTime] = useState(null);
    const [isFinished, setIsFinished] = useState(false);
    const [isFocused, setIsFocused] = useState(true);
    const timestampsRef = useRef([]);
    const errorCountRef = useRef(0);
    const wpmHistoryRef = useRef([]);
    // Сброс при изменении текста
    useEffect(() => {
        setChars(text.split('').map(char => ({ char, status: 'pending' })));
        setCurrentIndex(0);
        setStartTime(null);
        setIsFinished(false);
        timestampsRef.current = [];
        errorCountRef.current = 0;
        wpmHistoryRef.current = [];
    }, [text]);
    const calculateResult = useCallback(() => {
        const timeElapsed = startTime ? (Date.now() - startTime) / 1000 : 0;
        const correctChars = chars.filter(c => c.status === 'correct').length;
        const totalChars = currentIndex;
        const minutes = timeElapsed / 60;
        const wpm = minutes > 0 ? Math.round((correctChars / 5) / minutes) : 0;
        const rawWpm = minutes > 0 ? Math.round((totalChars / 5) / minutes) : 0;
        const accuracy = totalChars > 0
            ? Math.round((correctChars / totalChars) * 100)
            : 100;
        // Consistency = стандартное отклонение WPM в процессе
        const consistency = calculateConsistency(wpmHistoryRef.current);
        return {
            wpm,
            rawWpm,
            accuracy,
            errors: errorCountRef.current,
            correctChars,
            totalChars,
            timeElapsed,
            consistency,
            timestamp: Date.now(),
            mode,
            language
        };
    }, [chars, currentIndex, startTime, mode, language]);
    const handleKeyPress = useCallback((key) => {
        if (isFinished || currentIndex >= text.length)
            return;
        const now = Date.now();
        if (!startTime) {
            setStartTime(now);
        }
        const expectedChar = text[currentIndex];
        const isCorrect = key === expectedChar;
        if (!isCorrect) {
            errorCountRef.current += 1;
        }
        timestampsRef.current.push({
            index: currentIndex,
            timestamp: now,
            correct: isCorrect
        });
        // Обновляем WPM историю каждые 10 символов для consistency
        if (currentIndex > 0 && currentIndex % 10 === 0 && startTime) {
            const elapsed = (now - startTime) / 1000 / 60;
            const currentWpm = elapsed > 0 ? (currentIndex / 5) / elapsed : 0;
            wpmHistoryRef.current.push(currentWpm);
        }
        setChars(prev => {
            const updated = [...prev];
            updated[currentIndex] = {
                char: expectedChar,
                status: isCorrect ? 'correct' : 'incorrect',
                timestamp: now
            };
            return updated;
        });
        const newIndex = currentIndex + 1;
        setCurrentIndex(newIndex);
        if (newIndex >= text.length) {
            setIsFinished(true);
            const result = calculateResult();
            onComplete?.(result);
        }
    }, [currentIndex, text, startTime, isFinished, calculateResult, onComplete]);
    const handleBackspace = useCallback(() => {
        if (currentIndex === 0 || isFinished)
            return;
        const newIndex = currentIndex - 1;
        setChars(prev => {
            const updated = [...prev];
            updated[newIndex] = {
                char: text[newIndex],
                status: 'pending'
            };
            return updated;
        });
        setCurrentIndex(newIndex);
    }, [currentIndex, text, isFinished]);
    const reset = useCallback(() => {
        setChars(text.split('').map(char => ({ char, status: 'pending' })));
        setCurrentIndex(0);
        setStartTime(null);
        setIsFinished(false);
        timestampsRef.current = [];
        errorCountRef.current = 0;
        wpmHistoryRef.current = [];
    }, [text]);
    const getCurrentStats = useCallback(() => {
        if (!startTime)
            return { wpm: 0, accuracy: 100 };
        const timeElapsed = (Date.now() - startTime) / 1000 / 60;
        const correctChars = chars.filter(c => c.status === 'correct').length;
        const wpm = timeElapsed > 0 ? Math.round((correctChars / 5) / timeElapsed) : 0;
        const accuracy = currentIndex > 0
            ? Math.round((correctChars / currentIndex) * 100)
            : 100;
        return { wpm, accuracy };
    }, [chars, currentIndex, startTime]);
    return {
        chars,
        currentIndex,
        isFinished,
        isFocused,
        setIsFocused,
        handleKeyPress,
        handleBackspace,
        reset,
        getCurrentStats,
        progress: text.length > 0 ? (currentIndex / text.length) * 100 : 0
    };
};
function calculateConsistency(wpmHistory) {
    if (wpmHistory.length < 2)
        return 100;
    const mean = wpmHistory.reduce((a, b) => a + b, 0) / wpmHistory.length;
    const variance = wpmHistory.reduce((sum, wpm) => sum + Math.pow(wpm - mean, 2), 0) / wpmHistory.length;
    const stdDev = Math.sqrt(variance);
    // Чем меньше отклонение, тем выше consistency
    const consistencyScore = Math.max(0, 100 - (stdDev / mean) * 100);
    return Math.round(consistencyScore);
}
