import React, { useState, useEffect, useRef } from 'react';
import { Question } from '../types';
import { CheckIcon, XIcon, MicrophoneIcon, PlayIcon } from './icons';
// FIX: Import GoogleGenAI for pronunciation feedback.
import { GoogleGenAI } from '@google/genai';

interface QuizScreenProps {
  roundNumber: number;
  questions: Question[];
  onRoundComplete: (success: boolean) => void;
  totalScore: number;
  onAddScore: (points: number) => void;
}

// FIX: Initialize the GoogleGenAI client.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// FIX: Add helper function to convert Blob to a Base64 string for the API.
const blobToBase64 = (blob: Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result.split(',')[1]);
      } else {
        reject(new Error('Failed to convert blob to base64.'));
      }
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};

const QuizScreen: React.FC<QuizScreenProps> = ({ roundNumber, questions, onRoundComplete, totalScore, onAddScore }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);
  const [pronunciationFeedback, setPronunciationFeedback] = useState<string | null>(null);
  // FIX: Add loading state for Gemini API call.
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    if (feedback === 'incorrect') {
      const timer = setTimeout(() => {
        onRoundComplete(false);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [feedback, onRoundComplete]);

  const resetForNextQuestion = () => {
    setSelectedAnswer(null);
    setFeedback(null);
    setIsAnswered(false);
    setIsRecording(false);
    setRecordedAudioUrl(null);
    setPronunciationFeedback(null);
    // FIX: Reset analyzing state for the next question.
    setIsAnalyzing(false);
    mediaRecorderRef.current = null;
    audioChunksRef.current = [];
  };

  const handleNext = () => {
    if (currentIndex === questions.length - 1) {
      onRoundComplete(true);
    } else {
      setCurrentIndex(prev => prev + 1);
      resetForNextQuestion();
    }
  };
  
  const handleAnswerClick = (answer: string) => {
    if (isAnswered) return;

    setIsAnswered(true);
    setSelectedAnswer(answer);
    if (answer === currentQuestion.correctAnswer) {
      setFeedback('correct');
      onAddScore(10);
    } else {
      setFeedback('incorrect');
    }
  };
  
  const getButtonClass = (option: string) => {
    if (!isAnswered) {
      return 'bg-blue-700 hover:bg-blue-600';
    }
    if (option === currentQuestion.correctAnswer) {
      return 'bg-green-600 animate-pulse';
    }
    if (option === selectedAnswer && option !== currentQuestion.correctAnswer) {
      return 'bg-red-600';
    }
    return 'bg-gray-700 opacity-50';
  };
  
  // FIX: Create a function to get pronunciation feedback from Gemini API.
  const getPronunciationFeedback = async (audioBlob: Blob) => {
    setIsAnalyzing(true);
    setPronunciationFeedback(null);
    try {
      const audioBase64 = await blobToBase64(audioBlob);
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: [
          {
            parts: [
              { text: `The user is learning Spanish. They are trying to say "${currentQuestion.correctAnswer}". Listen to their pronunciation and give them short, encouraging, one-sentence feedback in English. For example: "Sounds great!", "You're very close, try to roll your 'r' a bit more.", "Excellent pronunciation!".` },
              { inlineData: { mimeType: 'audio/webm', data: audioBase64 } }
            ]
          }
        ],
      });
      setPronunciationFeedback(response.text);
    } catch (error) {
      console.error("Error with Gemini API:", error);
      setPronunciationFeedback("Sorry, I couldn't analyze the audio right now.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleStartRecording = async () => {
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaRecorderRef.current = new MediaRecorder(stream, { mimeType: 'audio/webm' });
        audioChunksRef.current = [];
        
        mediaRecorderRef.current.ondataavailable = (event) => {
          audioChunksRef.current.push(event.data);
        };

        mediaRecorderRef.current.onstop = () => {
          const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
          const audioUrl = URL.createObjectURL(audioBlob);
          setRecordedAudioUrl(audioUrl);
          // FIX: Call Gemini for pronunciation feedback instead of using random messages.
          getPronunciationFeedback(audioBlob);
          stream.getTracks().forEach(track => track.stop());
        };
        
        mediaRecorderRef.current.start();
        setIsRecording(true);
      } catch (err) {
        console.error("Error accessing microphone:", err);
        setPronunciationFeedback("Couldn't access the microphone. Please check permissions.");
      }
    }
  };

  const handleStopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const playRecording = () => {
    if (recordedAudioUrl) {
      const audio = new Audio(recordedAudioUrl);
      audio.play();
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-4 md:p-8 bg-black bg-opacity-50 rounded-2xl shadow-2xl border border-blue-800">
      <div className="flex justify-between items-start text-center mb-6">
        <div className="text-left">
          <h2 className="text-xl md:text-2xl font-bold text-blue-300">Round {roundNumber}</h2>
          <p className="text-lg text-gray-300">Question {currentIndex + 1} of {questions.length}</p>
        </div>
        <div className="text-right">
            <p className="text-lg text-gray-300">Score</p>
            <p className="text-2xl font-bold text-yellow-300">{totalScore}</p>
        </div>
      </div>
      <div className="w-full bg-blue-900 rounded-full h-2.5">
          <div className="bg-green-500 h-2.5 rounded-full" style={{ width: `${((currentIndex) / questions.length) * 100}%` }}></div>
      </div>

      <div className="text-center my-8 min-h-[7rem] flex items-center justify-center">
        <p className="text-2xl md:text-4xl font-semibold leading-tight">{currentQuestion.question}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {currentQuestion.options.map((option) => (
          <button
            key={option}
            onClick={() => handleAnswerClick(option)}
            disabled={isAnswered}
            className={`flex items-center justify-between w-full text-white font-bold py-4 px-6 rounded-lg transition-all duration-300 transform ${getButtonClass(option)} ${!isAnswered ? 'hover:scale-105' : 'cursor-not-allowed'}`}
          >
            <span className="text-lg">{option}</span>
            {isAnswered && option === selectedAnswer && (
                feedback === 'correct' ? <CheckIcon className="w-6 h-6" /> : <XIcon className="w-6 h-6" />
            )}
          </button>
        ))}
      </div>

      {feedback === 'correct' && (
        <div className="mt-8 p-6 bg-blue-900 bg-opacity-50 rounded-lg animate-fadeIn border border-blue-700">
            <h3 className="text-2xl font-bold text-green-400">Correct!</h3>
            <p className="text-lg mt-2">The answer is <span className="font-bold text-white">{currentQuestion.correctAnswer}</span>.</p>
            <p className="text-md mt-4 mb-4 text-gray-300">Now, try saying it out loud!</p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                {/* FIX: Disable buttons while analyzing audio. */}
                {!isRecording && (
                    <button onClick={handleStartRecording} disabled={isAnalyzing} className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold py-2 px-4 rounded-full disabled:bg-gray-500 disabled:cursor-not-allowed">
                        <MicrophoneIcon className="w-6 h-6" />
                        Record Pronunciation
                    </button>
                )}
                {isRecording && (
                    <button onClick={handleStopRecording} className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white font-bold py-2 px-4 rounded-full animate-pulse">
                        <div className="w-6 h-6 flex items-center justify-center"><div className="w-3 h-3 bg-white rounded-sm"></div></div>
                        Stop Recording
                    </button>
                )}
                {recordedAudioUrl && (
                    <button onClick={playRecording} disabled={isAnalyzing} className="flex items-center gap-2 bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-full disabled:bg-gray-500 disabled:cursor-not-allowed">
                        <PlayIcon className="w-6 h-6" />
                        Listen
                    </button>
                )}
            </div>
            
            {/* FIX: Show an analyzing indicator or the final feedback from Gemini. */}
            <div className="mt-4 text-center min-h-[1.5rem]">
              {isAnalyzing && (
                  <p className="text-yellow-300 font-semibold animate-pulse">Analyzing pronunciation...</p>
              )}
              {pronunciationFeedback && !isAnalyzing && (
                  <p className="text-yellow-300 font-semibold">{pronunciationFeedback}</p>
              )}
            </div>
            
            <div className="text-center mt-6">
                <button onClick={handleNext} className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-8 rounded-full">
                    {currentIndex === questions.length - 1 ? 'Finish Round' : 'Next Question'}
                </button>
            </div>
        </div>
      )}
    </div>
  );
};

export default QuizScreen;
