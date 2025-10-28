
import { QuizData, AnimalPrize } from './types';

export const QUESTIONS_PER_ROUND = 5;
export const TOTAL_ROUNDS = 10;

export const QUIZ_DATA: QuizData = [
  // Round 1: Greetings
  [
    { question: "How do you say 'Hello' in Spanish?", options: ["Adiós", "Hola", "Gracias", "Por favor"], correctAnswer: "Hola" },
    { question: "How do you say 'Goodbye'?", options: ["Hola", "Gracias", "Adiós", "Sí"], correctAnswer: "Adiós" },
    { question: "What is 'Thank you'?", options: ["De nada", "Lo siento", "Gracias", "Perdón"], correctAnswer: "Gracias" },
    { question: "How do you say 'Please'?", options: ["Por favor", "Sí", "No", "Buenos días"], correctAnswer: "Por favor" },
    { question: "What does 'Sí' mean?", options: ["No", "Maybe", "Yes", "Okay"], correctAnswer: "Yes" },
  ],
  // Round 2: Colors
  [
    { question: "What is the color 'Red'?", options: ["Verde", "Azul", "Rojo", "Amarillo"], correctAnswer: "Rojo" },
    { question: "What is 'Azul'?", options: ["Green", "Blue", "Yellow", "Black"], correctAnswer: "Blue" },
    { question: "How do you say 'Green'?", options: ["Verde", "Blanco", "Negro", "Rojo"], correctAnswer: "Verde" },
    { question: "What is 'Amarillo'?", options: ["White", "Orange", "Yellow", "Purple"], correctAnswer: "Yellow" },
    { question: "What is the color 'Black'?", options: ["Blanco", "Gris", "Negro", "Marrón"], correctAnswer: "Negro" },
  ],
  // Round 3: Numbers 1-5
  [
    { question: "How do you say 'One'?", options: ["Dos", "Tres", "Uno", "Cinco"], correctAnswer: "Uno" },
    { question: "What is 'Dos'?", options: ["Three", "Two", "Four", "One"], correctAnswer: "Two" },
    { question: "How do you say 'Three'?", options: ["Tres", "Cuatro", "Cinco", "Uno"], correctAnswer: "Tres" },
    { question: "What is 'Cuatro'?", options: ["Five", "Two", "Four", "Three"], correctAnswer: "Four" },
    { question: "How do you say 'Five'?", options: ["Dos", "Cinco", "Uno", "Cuatro"], correctAnswer: "Cinco" },
  ],
    // Round 4: Numbers 6-10
  [
    { question: "How do you say 'Six'?", options: ["Siete", "Ocho", "Seis", "Nueve"], correctAnswer: "Seis" },
    { question: "What is 'Siete'?", options: ["Seven", "Six", "Eight", "Ten"], correctAnswer: "Seven" },
    { question: "How do you say 'Eight'?", options: ["Diez", "Nueve", "Siete", "Ocho"], correctAnswer: "Ocho" },
    { question: "What is 'Nueve'?", options: ["Six", "Ten", "Nine", "Seven"], correctAnswer: "Nine" },
    { question: "How do you say 'Ten'?", options: ["Diez", "Seis", "Ocho", "Siete"], correctAnswer: "Diez" },
  ],
  // Round 5: Basic Animals
  [
    { question: "How do you say 'Dog'?", options: ["Gato", "Perro", "Pájaro", "Pez"], correctAnswer: "Perro" },
    { question: "What is 'Gato'?", options: ["Fish", "Bird", "Cat", "Dog"], correctAnswer: "Cat" },
    { question: "How do you say 'Bird'?", options: ["Ratón", "León", "Pájaro", "Serpiente"], correctAnswer: "Pájaro" },
    { question: "What is 'Pez'?", options: ["Horse", "Fish", "Cow", "Pig"], correctAnswer: "Fish" },
    { question: "How do you say 'Mouse'?", options: ["Ratón", "Oso", "Tigre", "Elefante"], correctAnswer: "Ratón" },
  ],
  // Round 6: Family Members
  [
    { question: "How do you say 'Mother'?", options: ["Padre", "Hermano", "Madre", "Hermana"], correctAnswer: "Madre" },
    { question: "What is 'Padre'?", options: ["Sister", "Father", "Brother", "Mother"], correctAnswer: "Father" },
    { question: "How do you say 'Brother'?", options: ["Hermana", "Abuelo", "Hermano", "Abuela"], correctAnswer: "Hermano" },
    { question: "What is 'Hermana'?", options: ["Grandmother", "Grandfather", "Sister", "Brother"], correctAnswer: "Sister" },
    { question: "How do you say 'Family'?", options: ["Amigos", "Familia", "Casa", "Escuela"], correctAnswer: "Familia" },
  ],
  // Round 7: Food
  [
    { question: "How do you say 'Apple'?", options: ["Naranja", "Plátano", "Manzana", "Uva"], correctAnswer: "Manzana" },
    { question: "What is 'Leche'?", options: ["Bread", "Cheese", "Water", "Milk"], correctAnswer: "Milk" },
    { question: "How do you say 'Bread'?", options: ["Queso", "Pan", "Agua", "Carne"], correctAnswer: "Pan" },
    { question: "What is 'Agua'?", options: ["Juice", "Water", "Soda", "Milk"], correctAnswer: "Water" },
    { question: "How do you say 'Cheese'?", options: ["Pescado", "Pollo", "Queso", "Huevo"], correctAnswer: "Queso" },
  ],
  // Round 8: Days of the week
  [
    { question: "How do you say 'Monday'?", options: ["Martes", "Miércoles", "Lunes", "Jueves"], correctAnswer: "Lunes" },
    { question: "What is 'Viernes'?", options: ["Wednesday", "Thursday", "Friday", "Saturday"], correctAnswer: "Friday" },
    { question: "How do you say 'Sunday'?", options: ["Sábado", "Domingo", "Lunes", "Martes"], correctAnswer: "Domingo" },
    { question: "What is 'Miércoles'?", options: ["Tuesday", "Wednesday", "Thursday", "Friday"], correctAnswer: "Wednesday" },
    { question: "What is 'Sábado'?", options: ["Sunday", "Friday", "Saturday", "Monday"], correctAnswer: "Saturday" },
  ],
  // Round 9: Basic Verbs
  [
    { question: "How do you say 'to eat'?", options: ["Beber", "Correr", "Comer", "Dormir"], correctAnswer: "Comer" },
    { question: "What does 'beber' mean?", options: ["To sleep", "To run", "To drink", "To read"], correctAnswer: "To drink" },
    { question: "How do you say 'to run'?", options: ["Leer", "Escribir", "Jugar", "Correr"], correctAnswer: "Correr" },
    { question: "What does 'dormir' mean?", options: ["To play", "To write", "To sleep", "To eat"], correctAnswer: "To sleep" },
    { question: "How do you say 'to play'?", options: ["Jugar", "Comer", "Beber", "Leer"], correctAnswer: "Jugar" },
  ],
  // Round 10: Simple Phrases
  [
    { question: "What is 'My name is...'?", options: ["¿Cómo te llamas?", "Me llamo...", "Mucho gusto", "Estoy bien"], correctAnswer: "Me llamo..." },
    { question: "How do you ask 'How are you?'", options: ["¿Cómo te llamas?", "¿Qué hora es?", "¿De dónde eres?", "¿Cómo estás?"], correctAnswer: "¿Cómo estás?" },
    { question: "What is 'I am well, thank you.'?", options: ["No muy bien", "Así así", "Estoy bien, gracias.", "De nada"], correctAnswer: "Estoy bien, gracias." },
    { question: "What does '¿Qué hora es?' mean?", options: ["What is your name?", "Where are you from?", "What time is it?", "How old are you?"], correctAnswer: "What time is it?" },
    { question: "How do you say 'Nice to meet you.'?", options: ["Mucho gusto", "Adiós", "Hasta luego", "Buenos días"], correctAnswer: "Mucho gusto" },
  ]
];


export const ANIMAL_PRIZES: AnimalPrize[] = [
  { name: "Mouse", imageUrl: "https://picsum.photos/seed/mouse/400", animation: "animate-bounce" },
  { name: "Rabbit", imageUrl: "https://picsum.photos/seed/rabbit/400", animation: "animate-pulse" },
  { name: "Fox", imageUrl: "https://picsum.photos/seed/fox/400", animation: "animate-bounce" },
  { name: "Cat", imageUrl: "https://picsum.photos/seed/cat/400", animation: "animate-pulse" },
  { name: "Dog", imageUrl: "https://picsum.photos/seed/dog/400", animation: "animate-bounce" },
  { name: "Deer", imageUrl: "https://picsum.photos/seed/deer/400", animation: "animate-pulse" },
  { name: "Bear", imageUrl: "https://picsum.photos/seed/bear/400", animation: "animate-bounce" },
  { name: "Lion", imageUrl: "https://picsum.photos/seed/lion/400", animation: "animate-pulse" },
  { name: "Whale", imageUrl: "https://picsum.photos/seed/whale/400", animation: "animate-bounce" },
  { name: "Elephant", imageUrl: "https://picsum.photos/seed/elephant/400", animation: "animate-pulse" },
];
