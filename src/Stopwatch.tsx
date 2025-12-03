import { useState, useEffect, useCallback } from "react";

export default function Stopwatch() {
    // 🟢 상태
    const [seconds, setSeconds] = useState(0);
    const [running, setRunning] = useState(false);
    const [laps, setLaps] = useState<number[]>([])

    // 🟢 핸들러 (아래에서 구현)
    const start = useCallback(() => {
        // TODO: running을 true로
        setRunning(true)
    }, []);

    const pause = useCallback(() => {
        // TODO: running을 false로
        setRunning(false);
    }, []);

    const reset = useCallback(() => {
        // TODO: running false + seconds 0
        setRunning(false);
        setSeconds(0)
    }, []);

    const lap = useCallback(() => {
        if(!running) return
        setLaps(v => [...v, seconds])
        setSeconds(0)
    }, [seconds, running])

    // 🟢 타이머 동작 (아래 useEffect에서 구현)
    useEffect(() => {
        if(!running){
            return
        }
        const id = setInterval(() => {
            setSeconds(v => v + 1)
        }, 1000);
        return () => clearInterval(id)
    }, [running])

    useEffect(() => {
        const handleKeyDown = (e : KeyboardEvent) => {
            if(e.code === 'Space'){
                if(running){
                    pause()
                } else{
                    start()
                }
            }
            if (e.code === "KeyR") {
                reset()
            }
        }
        window.addEventListener("keydown", handleKeyDown);
        // 컴포넌트 언마운트 시 이벤트 제거
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [running])

    // 🟢 표시 문자열 (mm:ss)
    const display = useCallback((v : number) : string => {
        // TODO:// 1) 분 = Math.floor(seconds / 60)
        // 2) 초 = seconds % 60
        // 3) 두 자리로 맞추기: String(n).padStart(2, "0")
        // 4) "mm:ss"로 반환
        const m =  Math.floor(v/60)
        const s = v % 60
        const ms = String(m).padStart(2, "0")
        const ss = String(s).padStart(2, "0")
        
        if(m >= 10){
            const hs = String(Math.floor(m/60)).padStart(2, "0")
            return hs + ":" + ms + ":" + ss;
        }

        return ms + ":" + ss;
    }, []);

    return (
        <div className="w-full flex flex-col items-center p-6">
            <div className="w-80 p-4 border rounded">
                <h1 className="text-xl font-bold mb-2">⏱ Stopwatch</h1>
                {/* 시간 표시 */}
                <div className="mb-2" style={{ fontSize: 40, textAlign: "center" }}>
                    {display(seconds)}
                </div>
                {/* 버튼들 */}
                <div className="mb-2" style={{ textAlign: "center" }}>
                {/* gap 대신 margin-right로 간격 */}
                <button disabled={running} className="btn btn-primary mr-2" onClick={start}>
                    시작
                </button>
                <button disabled={!running} className="btn btn-outline mr-2" onClick={pause}>
                    일시정지
                </button>
                <button className="btn" onClick={reset}>리셋</button>
                <button className="btn" onClick={lap}>랩</button>
                </div>
                {/* 상태 표시(선택) */}
                <p className="text-sm" style={{ textAlign: "center" }}>
                    상태: {running ? "동작 중" : "정지"}
                </p>
                {
                    laps.map((v, i) => (
                        <p key={i}>
                            {display(v)}
                        </p>
                    ))
                }
            </div>
        </div>
    );
}