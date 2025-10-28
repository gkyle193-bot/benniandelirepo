
export interface Question {
  question: string;
  options: string[];
  correctAnswer: string;
}

export type QuizData = Question[][];

export interface AnimalPrize {
  name: string;
  imageUrl: string;
  animation: string;
}
