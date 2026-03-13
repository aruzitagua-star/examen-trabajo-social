'use client''use client'

import { useState, useCallback, useEffect, useMemo } from 'react';
import { questions, getTotalPoints, Question } from '@/data/questions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Volume2, 
  VolumeX, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  XCircle, 
  Award,
  BookOpen,
  Users,
  Scale,
  Landmark,
  GraduationCap,
  RotateCcw,
  Home,
  User,
  CreditCard,
  AlertCircle,
  ShieldCheck
} from 'lucide-react';

type ExamState = 'welcome' | 'register' | 'exam' | 'results';

interface Answer {
  questionId: number;
  selected: number | null;
}

interface StudentInfo {
  nombre: string;
  cedula: string;
}

// Fisher-Yates shuffle algorithm
const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export default function ExamApp() {
  const [examState, setExamState] = useState<ExamState>('welcome');
  const [studentInfo, setStudentInfo] = useState<StudentInfo>({ nombre: '', cedula: '' });
  const [formErrors, setFormErrors] = useState<{ nombre?: string; cedula?: string }>({});
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);
  const totalPoints = getTotalPoints();

  // Shuffle questions once when exam starts
  const [shuffledQuestions, setShuffledQuestions] = useState<Question[]>([]);

  useEffect(() => {
    if (typeof window !== 'undefined' && !('speechSynthesis' in window)) {
      setSpeechSupported(false);
    }
  }, []);

  const speak = useCallback((text: string) => {
    if (!('speechSynthesis' in window)) return;
    
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-ES';
    utterance.rate = 0.9;
    utterance.pitch = 1;
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    window.speechSynthesis.speak(utterance);
  }, []);

  const speakQuestion = useCallback((question: Question) => {
    const optionsText = question.options
      .map((opt, i) => `Opción ${String.fromCharCode(65 + i)}: ${opt}`)
      .join('. ');
    
    const fullText = `Pregunta ${question.id}. ${question.question}. ${optionsText}`;
    speak(fullText);
  }, [speak]);

  const stopSpeaking = useCallback(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, []);

  const validateForm = (): boolean => {
    const errors: { nombre?: string; cedula?: string } = {};
    
    if (!studentInfo.nombre.trim()) {
      errors.nombre = 'El nombre es obligatorio';
    } else if (studentInfo.nombre.trim().length < 3) {
      errors.nombre = 'El nombre debe tener al menos 3 caracteres';
    }
    
    if (!studentInfo.cedula.trim()) {
      errors.cedula = 'La cédula es obligatoria';
    } else if (!/^\d{6,12}$/.test(studentInfo.cedula.trim())) {
      errors.cedula = 'La cédula debe tener entre 6 y 12 dígitos';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleGoToRegister = () => {
    setExamState('register');
  };

  const handleStartExam = () => {
    if (!validateForm()) return;
    
    // Shuffle questions for this student
    const shuffled = shuffleArray(questions);
    setShuffledQuestions(shuffled);
    
    // Initialize answers for shuffled questions
    setAnswers(shuffled.map(q => ({ questionId: q.id, selected: null })));
    
    setExamState('exam');
    setCurrentQuestion(0);
  };

  const handleSelectAnswer = (value: string) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = {
      ...newAnswers[currentQuestion],
      selected: parseInt(value)
    };
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < shuffledQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      stopSpeaking();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      stopSpeaking();
    }
  };

  const handleFinishExam = () => {
    stopSpeaking();
    setExamState('results');
  };

  const handleRestart = () => {
    setExamState('welcome');
    setCurrentQuestion(0);
    setStudentInfo({ nombre: '', cedula: '' });
    setAnswers([]);
    setShuffledQuestions([]);
    setFormErrors({});
  };

  const calculateScore = () => {
    let correct = 0;
    let points = 0;
    
    answers.forEach((answer, index) => {
      if (answer.selected === shuffledQuestions[index].correct) {
        correct++;
        points += shuffledQuestions[index].points;
      }
    });
    
    return { correct, points };
  };

  // Calculate grade on Colombian scale (0.0 to 5.0)
  const calculateColombianGrade = (correct: number, total: number): number => {
    return (correct / total) * 5;
  };

  const getGrade = (colombianGrade: number): { label: string; color: string; icon: React.ReactNode } => {
    if (colombianGrade >= 4.5) return { label: '¡Excelente!', color: 'text-green-600', icon: <Award className="w-8 h-8" /> };
    if (colombianGrade >= 4.0) return { label: '¡Muy Bien!', color: 'text-blue-600', icon: <CheckCircle2 className="w-8 h-8" /> };
    if (colombianGrade >= 3.0) return { label: 'Aprobado', color: 'text-yellow-600', icon: <GraduationCap className="w-8 h-8" /> };
    if (colombianGrade >= 2.0) return { label: 'Reprobado', color: 'text-orange-600', icon: <BookOpen className="w-8 h-8" /> };
    return { label: 'Reprobado', color: 'text-red-600', icon: <XCircle className="w-8 h-8" /> };
  };

  // Welcome Screen
  if (examState === 'welcome') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex flex-col">
        <div className="flex-1 flex items-center justify-center p-4">
          <Card className="w-full max-w-2xl shadow-xl border-0 overflow-hidden">
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-8 text-white text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-white/20 p-4 rounded-full">
                  <Landmark className="w-16 h-16" />
                </div>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                Examen Final
              </h1>
              <p className="text-emerald-100 text-lg">
                Estado, Participación Ciudadana y Trabajo Social
              </p>
              <p className="text-emerald-200 text-sm mt-2">
                Contexto: Zaragoza, Antioquia - Bajo Cauca
              </p>
            </div>
            
            <CardContent className="p-6 md:p-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center p-4 bg-emerald-50 rounded-lg">
                  <BookOpen className="w-8 h-8 mx-auto text-emerald-600 mb-2" />
                  <p className="text-2xl font-bold text-emerald-700">{questions.length}</p>
                  <p className="text-sm text-gray-600">Preguntas</p>
                </div>
                <div className="text-center p-4 bg-teal-50 rounded-lg">
                  <Award className="w-8 h-8 mx-auto text-teal-600 mb-2" />
                  <p className="text-2xl font-bold text-teal-700">{totalPoints}</p>
                  <p className="text-sm text-gray-600">Puntos</p>
                </div>
                <div className="text-center p-4 bg-cyan-50 rounded-lg">
                  <Users className="w-8 h-8 mx-auto text-cyan-600 mb-2" />
                  <p className="text-2xl font-bold text-cyan-700">50%</p>
                  <p className="text-sm text-gray-600">Para aprobar</p>
                </div>
                <div className="text-center p-4 bg-amber-50 rounded-lg">
                  <Volume2 className="w-8 h-8 mx-auto text-amber-600 mb-2" />
                  <p className="text-2xl font-bold text-amber-700">Audio</p>
                  <p className="text-sm text-gray-600">Disponible</p>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <h3 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
                  <Scale className="w-5 h-5" />
                  Instrucciones
                </h3>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Debes registrarte con tu nombre completo y cédula</li>
                  <li>• Las preguntas se presentarán en orden aleatorio</li>
                  <li>• Lee cada pregunta cuidadosamente antes de responder</li>
                  <li>• Puedes usar el botón de audio para escuchar la pregunta</li>
                  <li>• Navega entre preguntas usando los botones de navegación</li>
                  <li>• Al finalizar verás tu calificación y las respuestas correctas</li>
                </ul>
              </div>

              <Button 
                onClick={handleGoToRegister}
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white py-6 text-lg font-semibold shadow-lg"
              >
                <User className="w-6 h-6 mr-2" />
                Registrarse para el Examen
              </Button>
            </CardContent>
          </Card>
        </div>
        
        <footer className="bg-gray-100 border-t py-4 text-center text-sm text-gray-500">
          Examen de Trabajo Social - Universidad de Antioquia
        </footer>
      </div>
    );
  }

  // Registration Screen
  if (examState === 'register') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex flex-col">
        <div className="flex-1 flex items-center justify-center p-4">
          <Card className="w-full max-w-xl shadow-xl border-0 overflow-hidden">
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-6 text-white text-center">
              <div className="flex justify-center mb-3">
                <div className="bg-white/20 p-3 rounded-full">
                  <ShieldCheck className="w-10 h-10" />
                </div>
              </div>
              <h2 className="text-2xl font-bold mb-1">
                Registro del Estudiante
              </h2>
              <p className="text-emerald-100 text-sm">
                Ingresa tus datos para comenzar el examen
              </p>
            </div>
            
            <CardContent className="p-6 md:p-8">
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="nombre" className="text-base font-medium flex items-center gap-2">
                    <User className="w-4 h-4 text-emerald-600" />
                    Nombre Completo
                  </Label>
                  <Input
                    id="nombre"
                    type="text"
                    placeholder="Ej: Juan Carlos Pérez Gómez"
                    value={studentInfo.nombre}
                    onChange={(e) => {
                      setStudentInfo({ ...studentInfo, nombre: e.target.value });
                      if (formErrors.nombre) {
                        setFormErrors({ ...formErrors, nombre: undefined });
                      }
                    }}
                    className={`h-12 ${formErrors.nombre ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                  />
                  {formErrors.nombre && (
                    <p className="text-red-500 text-sm flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {formErrors.nombre}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cedula" className="text-base font-medium flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-emerald-600" />
                    Cédula de Ciudadanía
                  </Label>
                  <Input
                    id="cedula"
                    type="text"
                    placeholder="Ej: 12345678"
                    value={studentInfo.cedula}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, '');
                      setStudentInfo({ ...studentInfo, cedula: value });
                      if (formErrors.cedula) {
                        setFormErrors({ ...formErrors, cedula: undefined });
                      }
                    }}
                    className={`h-12 ${formErrors.cedula ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                    maxLength={12}
                  />
                  {formErrors.cedula && (
                    <p className="text-red-500 text-sm flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {formErrors.cedula}
                    </p>
                  )}
                </div>

                <Alert className="bg-amber-50 border-amber-200">
                  <AlertCircle className="w-4 h-4 text-amber-600" />
                  <AlertDescription className="text-amber-700">
                    <strong>Importante:</strong> Verifica que tus datos sean correctos. 
                    El nombre y cédula aparecerán en tu resultado final.
                  </AlertDescription>
                </Alert>

                <div className="flex gap-3 pt-2">
                  <Button 
                    variant="outline"
                    onClick={() => setExamState('welcome')}
                    className="flex-1 py-6"
                  >
                    <ChevronLeft className="w-5 h-5 mr-2" />
                    Volver
                  </Button>
                  <Button 
                    onClick={handleStartExam}
                    className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 py-6"
                  >
                    Comenzar Examen
                    <CheckCircle2 className="w-5 h-5 ml-2" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <footer className="bg-gray-100 border-t py-4 text-center text-sm text-gray-500">
          Examen de Trabajo Social - Universidad de Antioquia
        </footer>
      </div>
    );
  }

  // Results Screen
  if (examState === 'results') {
    const { correct, points } = calculateScore();
    const percentage = (correct / shuffledQuestions.length) * 100;
    const colombianGrade = calculateColombianGrade(correct, shuffledQuestions.length);
    const grade = getGrade(colombianGrade);

    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex flex-col">
        <div className="flex-1 flex items-center justify-center p-4">
          <Card className="w-full max-w-4xl shadow-xl border-0 overflow-hidden">
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-8 text-white text-center">
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                Resultados del Examen
              </h1>
            </div>
            
            <CardContent className="p-6 md:p-8">
              {/* Student Info */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6 border">
                <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <User className="w-5 h-5 text-emerald-600" />
                  Información del Estudiante
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Nombre Completo</p>
                    <p className="font-medium text-gray-800">{studentInfo.nombre}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Cédula de Ciudadanía</p>
                    <p className="font-medium text-gray-800">{studentInfo.cedula}</p>
                  </div>
                </div>
              </div>

              <div className="text-center mb-8">
                <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full bg-gray-100 mb-4 ${grade.color}`}>
                  {grade.icon}
                </div>
                <h2 className={`text-3xl font-bold ${grade.color}`}>{grade.label}</h2>
                
                {/* Nota Final Destacada */}
                <div className="mt-6 inline-flex flex-col items-center bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-4 rounded-2xl shadow-lg">
                  <span className="text-sm uppercase tracking-wide opacity-90">Nota Final</span>
                  <span className="text-5xl font-bold">{colombianGrade.toFixed(1)}</span>
                  <span className="text-sm opacity-90">de 5.0</span>
                </div>
                
                <p className="text-gray-600 mt-4">Has completado el examen</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                  <CheckCircle2 className="w-8 h-8 mx-auto text-green-600 mb-2" />
                  <p className="text-2xl font-bold text-green-700">{correct}</p>
                  <p className="text-sm text-gray-600">Correctas</p>
                </div>
                <div className="text-center p-4 bg-red-50 rounded-lg border border-red-200">
                  <XCircle className="w-8 h-8 mx-auto text-red-600 mb-2" />
                  <p className="text-2xl font-bold text-red-700">{shuffledQuestions.length - correct}</p>
                  <p className="text-sm text-gray-600">Incorrectas</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <Award className="w-8 h-8 mx-auto text-blue-600 mb-2" />
                  <p className="text-2xl font-bold text-blue-700">{points}/{totalPoints}</p>
                  <p className="text-sm text-gray-600">Puntos</p>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200">
                  <GraduationCap className="w-8 h-8 mx-auto text-purple-600 mb-2" />
                  <p className="text-3xl font-bold text-purple-700">{colombianGrade.toFixed(1)}</p>
                  <p className="text-sm text-gray-600">Calificación (0.0 - 5.0)</p>
                </div>
              </div>

              <div className="mb-8">
                <Progress value={percentage} className="h-4" />
              </div>

              <div className="mb-8">
                <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  Revisión de Respuestas
                </h3>
                <div className="max-h-96 overflow-y-auto space-y-3">
                  {shuffledQuestions.map((q, index) => {
                    const userAnswer = answers[index].selected;
                    const isCorrect = userAnswer === q.correct;
                    
                    return (
                      <div 
                        key={`${q.id}-${index}`}
                        className={`p-3 rounded-lg border ${
                          isCorrect 
                            ? 'bg-green-50 border-green-200' 
                            : 'bg-red-50 border-red-200'
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          {isCorrect ? (
                            <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                          ) : (
                            <XCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                          )}
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-800">
                              Pregunta {index + 1} (ID: {q.id})
                            </p>
                            <p className="text-xs text-gray-600 mt-1">
                              Tu respuesta: {userAnswer !== null ? String.fromCharCode(65 + userAnswer) : 'Sin respuesta'}
                              {!isCorrect && (
                                <span className="text-green-700 ml-2">
                                  • Correcta: {String.fromCharCode(65 + q.correct)}
                                </span>
                              )}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex gap-4">
                <Button 
                  onClick={handleRestart}
                  variant="outline"
                  className="flex-1 py-6"
                >
                  <Home className="w-5 h-5 mr-2" />
                  Volver al Inicio
                </Button>
                <Button 
                  onClick={() => {
                    // Re-shuffle questions for new attempt
                    const shuffled = shuffleArray(questions);
                    setShuffledQuestions(shuffled);
                    setAnswers(shuffled.map(q => ({ questionId: q.id, selected: null })));
                    setCurrentQuestion(0);
                    setExamState('exam');
                  }}
                  className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 py-6"
                >
                  <RotateCcw className="w-5 h-5 mr-2" />
                  Nuevo Intento
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <footer className="bg-gray-100 border-t py-4 text-center text-sm text-gray-500">
          Examen de Trabajo Social - Universidad de Antioquia
        </footer>
      </div>
    );
  }

  // Exam Screen
  const question = shuffledQuestions[currentQuestion];

  if (!question) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Landmark className="w-6 h-6 text-emerald-600" />
              <span className="font-semibold text-gray-800">Examen Final</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                {studentInfo.nombre}
              </Badge>
              <Badge variant="secondary" className="text-sm">
                {answers.filter(a => a.selected !== null).length}/{shuffledQuestions.length}
              </Badge>
            </div>
          </div>
          <Progress value={(answers.filter(a => a.selected !== null).length / shuffledQuestions.length) * 100} className="h-2" />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-start justify-center p-4 py-6">
        <Card className="w-full max-w-4xl shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-t-lg">
            <div className="flex items-center justify-between">
              <div>
                <CardDescription className="text-emerald-100">
                  Pregunta {currentQuestion + 1} de {shuffledQuestions.length}
                </CardDescription>
                <CardTitle className="text-lg md:text-xl mt-1 leading-relaxed">
                  {question.question}
                </CardTitle>
              </div>
              {speechSupported && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => isSpeaking ? stopSpeaking() : speakQuestion(question)}
                  className="text-white hover:bg-white/20 flex-shrink-0 ml-4"
                  title={isSpeaking ? "Detener audio" : "Escuchar pregunta"}
                >
                  {isSpeaking ? (
                    <VolumeX className="w-6 h-6" />
                  ) : (
                    <Volume2 className="w-6 h-6" />
                  )}
                </Button>
              )}
            </div>
          </CardHeader>
          
          <CardContent className="p-6">
            <RadioGroup
              value={answers[currentQuestion].selected?.toString() || ""}
              onValueChange={handleSelectAnswer}
              className="space-y-3"
            >
              {question.options.map((option, index) => (
                <div
                  key={index}
                  className={`flex items-start space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer hover:border-emerald-300 hover:bg-emerald-50 ${
                    answers[currentQuestion].selected === index
                      ? 'border-emerald-500 bg-emerald-50'
                      : 'border-gray-200'
                  }`}
                  onClick={() => handleSelectAnswer(index.toString())}
                >
                  <RadioGroupItem value={index.toString()} id={`option-${index}`} className="mt-1" />
                  <Label 
                    htmlFor={`option-${index}`} 
                    className="cursor-pointer flex-1 leading-relaxed"
                  >
                    <span className="font-semibold text-emerald-700 mr-2">
                      {String.fromCharCode(65 + index)}.
                    </span>
                    {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                className="px-6"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Anterior
              </Button>

              <div className="flex gap-1 overflow-x-auto max-w-xs md:max-w-md px-2">
                {shuffledQuestions.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentQuestion(index)}
                    className={`w-8 h-8 rounded text-xs font-medium flex-shrink-0 transition-all ${
                      index === currentQuestion
                        ? 'bg-emerald-600 text-white'
                        : answers[index].selected !== null
                        ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>

              {currentQuestion === shuffledQuestions.length - 1 ? (
                <Button
                  onClick={handleFinishExam}
                  className="px-6 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
                >
                  Finalizar
                  <CheckCircle2 className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button
                  onClick={handleNext}
                  className="px-6 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
                >
                  Siguiente
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t py-3 text-center text-sm text-gray-500">
        Examen de Trabajo Social - Universidad de Antioquia
      </footer>
    </div>
  );
}

import { useState, useCallback, useEffect } from 'react';
import { questions, getTotalPoints, Question } from '@/data/questions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { 
  Volume2, 
  VolumeX, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  XCircle, 
  Award,
  BookOpen,
  Users,
  Scale,
  Landmark,
  GraduationCap,
  RotateCcw,
  Home
} from 'lucide-react';

type ExamState = 'welcome' | 'exam' | 'results';

interface Answer {
  questionId: number;
  selected: number | null;
}

export default function ExamApp() {
  const [examState, setExamState] = useState<ExamState>('welcome');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>(
    questions.map(q => ({ questionId: q.id, selected: null }))
  );
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);
  const totalPoints = getTotalPoints();

  useEffect(() => {
    if (typeof window !== 'undefined' && !('speechSynthesis' in window)) {
      setSpeechSupported(false);
    }
  }, []);

  const speak = useCallback((text: string) => {
    if (!('speechSynthesis' in window)) return;
    
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-ES';
    utterance.rate = 0.9;
    utterance.pitch = 1;
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    window.speechSynthesis.speak(utterance);
  }, []);

  const speakQuestion = useCallback((question: Question) => {
    const optionsText = question.options
      .map((opt, i) => `Opción ${String.fromCharCode(65 + i)}: ${opt}`)
      .join('. ');
    
    const fullText = `Pregunta ${question.id}. ${question.question}. ${optionsText}`;
    speak(fullText);
  }, [speak]);

  const stopSpeaking = useCallback(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, []);

  const handleStartExam = () => {
    setExamState('exam');
    setCurrentQuestion(0);
    setAnswers(questions.map(q => ({ questionId: q.id, selected: null })));
  };

  const handleSelectAnswer = (value: string) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = {
      ...newAnswers[currentQuestion],
      selected: parseInt(value)
    };
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      stopSpeaking();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      stopSpeaking();
    }
  };

  const handleFinishExam = () => {
    stopSpeaking();
    setExamState('results');
  };

  const handleRestart = () => {
    setExamState('welcome');
    setCurrentQuestion(0);
    setAnswers(questions.map(q => ({ questionId: q.id, selected: null })));
  };

  const calculateScore = () => {
    let correct = 0;
    let points = 0;
    
    answers.forEach((answer, index) => {
      if (answer.selected === questions[index].correct) {
        correct++;
        points += questions[index].points;
      }
    });
    
    return { correct, points };
  };

  const getGrade = (percentage: number): { label: string; color: string; icon: React.ReactNode } => {
    if (percentage >= 90) return { label: '¡Excelente!', color: 'text-green-600', icon: <Award className="w-8 h-8" /> };
    if (percentage >= 80) return { label: '¡Muy Bien!', color: 'text-blue-600', icon: <CheckCircle2 className="w-8 h-8" /> };
    if (percentage >= 70) return { label: 'Aprobado', color: 'text-yellow-600', icon: <GraduationCap className="w-8 h-8" /> };
    if (percentage >= 60) return { label: 'Aprobado con dificultades', color: 'text-orange-600', icon: <BookOpen className="w-8 h-8" /> };
    return { label: 'Necesita mejorar', color: 'text-red-600', icon: <XCircle className="w-8 h-8" /> };
  };

  const answeredCount = answers.filter(a => a.selected !== null).length;
  const progress = (answeredCount / questions.length) * 100;

  // Welcome Screen
  if (examState === 'welcome') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex flex-col">
        <div className="flex-1 flex items-center justify-center p-4">
          <Card className="w-full max-w-2xl shadow-xl border-0 overflow-hidden">
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-8 text-white text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-white/20 p-4 rounded-full">
                  <Landmark className="w-16 h-16" />
                </div>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                Examen Final
              </h1>
              <p className="text-emerald-100 text-lg">
                Estado, Participación Ciudadana y Trabajo Social
              </p>
              <p className="text-emerald-200 text-sm mt-2">
                Contexto: Zaragoza, Antioquia - Bajo Cauca
              </p>
            </div>
            
            <CardContent className="p-6 md:p-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center p-4 bg-emerald-50 rounded-lg">
                  <BookOpen className="w-8 h-8 mx-auto text-emerald-600 mb-2" />
                  <p className="text-2xl font-bold text-emerald-700">{questions.length}</p>
                  <p className="text-sm text-gray-600">Preguntas</p>
                </div>
                <div className="text-center p-4 bg-teal-50 rounded-lg">
                  <Award className="w-8 h-8 mx-auto text-teal-600 mb-2" />
                  <p className="text-2xl font-bold text-teal-700">{totalPoints}</p>
                  <p className="text-sm text-gray-600">Puntos</p>
                </div>
                <div className="text-center p-4 bg-cyan-50 rounded-lg">
                  <Users className="w-8 h-8 mx-auto text-cyan-600 mb-2" />
                  <p className="text-2xl font-bold text-cyan-700">50%</p>
                  <p className="text-sm text-gray-600">Para aprobar</p>
                </div>
                <div className="text-center p-4 bg-amber-50 rounded-lg">
                  <Volume2 className="w-8 h-8 mx-auto text-amber-600 mb-2" />
                  <p className="text-2xl font-bold text-amber-700">Audio</p>
                  <p className="text-sm text-gray-600">Disponible</p>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <h3 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
                  <Scale className="w-5 h-5" />
                  Instrucciones
                </h3>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Lee cada pregunta cuidadosamente antes de responder</li>
                  <li>• Puedes usar el botón de audio para escuchar la pregunta</li>
                  <li>• Navega entre preguntas usando los botones de navegación</li>
                  <li>• Puedes cambiar tus respuestas antes de finalizar</li>
                  <li>• Al finalizar verás tu calificación y las respuestas correctas</li>
                </ul>
              </div>

              <Button 
                onClick={handleStartExam}
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white py-6 text-lg font-semibold shadow-lg"
              >
                <GraduationCap className="w-6 h-6 mr-2" />
                Comenzar Examen
              </Button>
            </CardContent>
          </Card>
        </div>
        
        <footer className="bg-gray-100 border-t py-4 text-center text-sm text-gray-500">
          Examen de Trabajo Social - Universidad de Antioquia
        </footer>
      </div>
    );
  }

  // Results Screen
  if (examState === 'results') {
    const { correct, points } = calculateScore();
    const percentage = (correct / questions.length) * 100;
    const grade = getGrade(percentage);

    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex flex-col">
        <div className="flex-1 flex items-center justify-center p-4">
          <Card className="w-full max-w-4xl shadow-xl border-0 overflow-hidden">
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-8 text-white text-center">
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                Resultados del Examen
              </h1>
            </div>
            
            <CardContent className="p-6 md:p-8">
              <div className="text-center mb-8">
                <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full bg-gray-100 mb-4 ${grade.color}`}>
                  {grade.icon}
                </div>
                <h2 className={`text-3xl font-bold ${grade.color}`}>{grade.label}</h2>
                <p className="text-gray-600 mt-2">Has completado el examen</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                  <CheckCircle2 className="w-8 h-8 mx-auto text-green-600 mb-2" />
                  <p className="text-2xl font-bold text-green-700">{correct}</p>
                  <p className="text-sm text-gray-600">Correctas</p>
                </div>
                <div className="text-center p-4 bg-red-50 rounded-lg border border-red-200">
                  <XCircle className="w-8 h-8 mx-auto text-red-600 mb-2" />
                  <p className="text-2xl font-bold text-red-700">{questions.length - correct}</p>
                  <p className="text-sm text-gray-600">Incorrectas</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <Award className="w-8 h-8 mx-auto text-blue-600 mb-2" />
                  <p className="text-2xl font-bold text-blue-700">{points}/{totalPoints}</p>
                  <p className="text-sm text-gray-600">Puntos</p>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200">
                  <GraduationCap className="w-8 h-8 mx-auto text-purple-600 mb-2" />
                  <p className="text-2xl font-bold text-purple-700">{percentage.toFixed(0)}%</p>
                  <p className="text-sm text-gray-600">Calificación</p>
                </div>
              </div>

              <div className="mb-8">
                <Progress value={percentage} className="h-4" />
              </div>

              <div className="mb-8">
                <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  Revisión de Respuestas
                </h3>
                <div className="max-h-96 overflow-y-auto space-y-3">
                  {questions.map((q, index) => {
                    const userAnswer = answers[index].selected;
                    const isCorrect = userAnswer === q.correct;
                    
                    return (
                      <div 
                        key={q.id}
                        className={`p-3 rounded-lg border ${
                          isCorrect 
                            ? 'bg-green-50 border-green-200' 
                            : 'bg-red-50 border-red-200'
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          {isCorrect ? (
                            <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                          ) : (
                            <XCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                          )}
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-800">
                              Pregunta {q.id}
                            </p>
                            <p className="text-xs text-gray-600 mt-1">
                              Tu respuesta: {userAnswer !== null ? String.fromCharCode(65 + userAnswer) : 'Sin respuesta'}
                              {!isCorrect && (
                                <span className="text-green-700 ml-2">
                                  • Correcta: {String.fromCharCode(65 + q.correct)}
                                </span>
                              )}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex gap-4">
                <Button 
                  onClick={handleRestart}
                  variant="outline"
                  className="flex-1 py-6"
                >
                  <Home className="w-5 h-5 mr-2" />
                  Volver al Inicio
                </Button>
                <Button 
                  onClick={handleStartExam}
                  className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 py-6"
                >
                  <RotateCcw className="w-5 h-5 mr-2" />
                  Repetir Examen
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <footer className="bg-gray-100 border-t py-4 text-center text-sm text-gray-500">
          Examen de Trabajo Social - Universidad de Antioquia
        </footer>
      </div>
    );
  }

  // Exam Screen
  const question = questions[currentQuestion];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Landmark className="w-6 h-6 text-emerald-600" />
              <span className="font-semibold text-gray-800">Examen Final</span>
            </div>
            <Badge variant="secondary" className="text-sm">
              {answeredCount}/{questions.length} respondidas
            </Badge>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-start justify-center p-4 py-6">
        <Card className="w-full max-w-4xl shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-t-lg">
            <div className="flex items-center justify-between">
              <div>
                <CardDescription className="text-emerald-100">
                  Pregunta {currentQuestion + 1} de {questions.length}
                </CardDescription>
                <CardTitle className="text-lg md:text-xl mt-1 leading-relaxed">
                  {question.question}
                </CardTitle>
              </div>
              {speechSupported && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => isSpeaking ? stopSpeaking() : speakQuestion(question)}
                  className="text-white hover:bg-white/20 flex-shrink-0 ml-4"
                  title={isSpeaking ? "Detener audio" : "Escuchar pregunta"}
                >
                  {isSpeaking ? (
                    <VolumeX className="w-6 h-6" />
                  ) : (
                    <Volume2 className="w-6 h-6" />
                  )}
                </Button>
              )}
            </div>
          </CardHeader>
          
          <CardContent className="p-6">
            <RadioGroup
              value={answers[currentQuestion].selected?.toString() || ""}
              onValueChange={handleSelectAnswer}
              className="space-y-3"
            >
              {question.options.map((option, index) => (
                <div
                  key={index}
                  className={`flex items-start space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer hover:border-emerald-300 hover:bg-emerald-50 ${
                    answers[currentQuestion].selected === index
                      ? 'border-emerald-500 bg-emerald-50'
                      : 'border-gray-200'
                  }`}
                  onClick={() => handleSelectAnswer(index.toString())}
                >
                  <RadioGroupItem value={index.toString()} id={`option-${index}`} className="mt-1" />
                  <Label 
                    htmlFor={`option-${index}`} 
                    className="cursor-pointer flex-1 leading-relaxed"
                  >
                    <span className="font-semibold text-emerald-700 mr-2">
                      {String.fromCharCode(65 + index)}.
                    </span>
                    {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                className="px-6"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Anterior
              </Button>

              <div className="flex gap-1 overflow-x-auto max-w-xs md:max-w-md px-2">
                {questions.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentQuestion(index)}
                    className={`w-8 h-8 rounded text-xs font-medium flex-shrink-0 transition-all ${
                      index === currentQuestion
                        ? 'bg-emerald-600 text-white'
                        : answers[index].selected !== null
                        ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>

              {currentQuestion === questions.length - 1 ? (
                <Button
                  onClick={handleFinishExam}
                  className="px-6 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
                >
                  Finalizar
                  <CheckCircle2 className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button
                  onClick={handleNext}
                  className="px-6 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
                >
                  Siguiente
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t py-3 text-center text-sm text-gray-500">
        Examen de Trabajo Social - Universidad de Antioquia
      </footer>
    </div>
  );
}
