import { useState } from 'react';
import { MessageCircle, TrendingUp, TrendingDown, Minus, BarChart3 } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { AIEngine } from '../utils/aiEngine';

interface AnalysisResult {
  text: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  score: number;
  keywords: string[];
}

export default function SentimentAnalysis() {
  const [inputText, setInputText] = useState('');
  const [results, setResults] = useState<AnalysisResult[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const sampleReviews = [
    "This product is absolutely amazing! Best purchase I've ever made. The quality is outstanding and customer service was excellent.",
    "Very disappointed with this product. It broke after just one week. Poor quality and not worth the money.",
    "The product works as described. Nothing special but does the job. Shipping was on time.",
    "I love everything about this! The design is beautiful, it's easy to use, and the features are fantastic. Highly recommend!",
    "Terrible experience. The product arrived damaged and customer support was unhelpful. Would not recommend."
  ];

  const handleAnalyze = () => {
    if (!inputText.trim()) return;

    setIsAnalyzing(true);

    setTimeout(() => {
      const analysis = AIEngine.analyzeSentiment(inputText);
      const result: AnalysisResult = {
        text: inputText,
        ...analysis
      };

      setResults([result, ...results]);
      setInputText('');
      setIsAnalyzing(false);
    }, 1000);
  };

  const loadSample = (review: string) => {
    setInputText(review);
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'text-green-600 bg-green-50 border-green-200';
      case 'negative': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return <TrendingUp className="w-5 h-5" />;
      case 'negative': return <TrendingDown className="w-5 h-5" />;
      default: return <Minus className="w-5 h-5" />;
    }
  };

  const getOverallStats = () => {
    if (results.length === 0) return null;

    const positive = results.filter(r => r.sentiment === 'positive').length;
    const negative = results.filter(r => r.sentiment === 'negative').length;
    const neutral = results.filter(r => r.sentiment === 'neutral').length;
    const avgScore = results.reduce((sum, r) => sum + r.score, 0) / results.length;

    return { positive, negative, neutral, avgScore, total: results.length };
  };

  const stats = getOverallStats();

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Customer Sentiment Analysis</h2>
            <p className="text-gray-600">Analyze customer reviews and feedback using AI-powered sentiment detection</p>
          </div>

          {/* Stats Overview */}
          {stats && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Total Analyzed</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                  </div>
                  <BarChart3 className="w-8 h-8 text-blue-600" />
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Positive</p>
                    <p className="text-2xl font-bold text-green-600">{stats.positive}</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-green-600" />
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Negative</p>
                    <p className="text-2xl font-bold text-red-600">{stats.negative}</p>
                  </div>
                  <TrendingDown className="w-8 h-8 text-red-600" />
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Avg Score</p>
                    <p className="text-2xl font-bold text-blue-600">{stats.avgScore.toFixed(0)}%</p>
                  </div>
                  <MessageCircle className="w-8 h-8 text-blue-600" />
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Input Section */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Analyze Feedback</h3>
              
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Paste customer review, feedback, or any text to analyze sentiment..."
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
              />

              <button
                onClick={handleAnalyze}
                disabled={!inputText.trim() || isAnalyzing}
                className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 mb-4"
              >
                {isAnalyzing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Analyzing...
                  </>
                ) : (
                  <>
                    <MessageCircle className="w-5 h-5" />
                    Analyze Sentiment
                  </>
                )}
              </button>

              <div className="border-t border-gray-200 pt-4">
                <p className="text-sm font-semibold text-gray-700 mb-3">Try sample reviews:</p>
                <div className="space-y-2">
                  {sampleReviews.map((review, index) => (
                    <button
                      key={index}
                      onClick={() => loadSample(review)}
                      className="w-full text-left px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm text-gray-700 transition-colors"
                    >
                      {review.substring(0, 60)}...
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Results Section */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Analysis Results</h3>
              
              {results.length === 0 ? (
                <div className="flex items-center justify-center h-64 text-center">
                  <div>
                    <MessageCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No analysis yet. Enter text and click "Analyze Sentiment" to get started.</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 max-h-[600px] overflow-y-auto">
                  {results.map((result, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className={`flex items-center gap-2 px-3 py-1 rounded-full border ${getSentimentColor(result.sentiment)}`}>
                          {getSentimentIcon(result.sentiment)}
                          <span className="font-semibold capitalize">{result.sentiment}</span>
                        </div>
                        <div className="text-sm font-semibold text-gray-700">
                          Score: {result.score.toFixed(0)}%
                        </div>
                      </div>

                      <p className="text-gray-700 text-sm mb-3 leading-relaxed">
                        {result.text}
                      </p>

                      {result.keywords.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          <span className="text-xs text-gray-500">Key terms:</span>
                          {result.keywords.map((keyword, i) => (
                            <span key={i} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                              {keyword}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* How It Works */}
          <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-100">
            <h3 className="font-bold text-gray-900 mb-4">How Sentiment Analysis Works</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <div className="w-10 h-10 bg-blue-600 text-white rounded-lg flex items-center justify-center font-bold mb-3">1</div>
                <h4 className="font-semibold text-gray-900 mb-2">Text Processing</h4>
                <p className="text-sm text-gray-600">AI analyzes the text and identifies emotional indicators, tone, and context</p>
              </div>
              <div>
                <div className="w-10 h-10 bg-purple-600 text-white rounded-lg flex items-center justify-center font-bold mb-3">2</div>
                <h4 className="font-semibold text-gray-900 mb-2">Classification</h4>
                <p className="text-sm text-gray-600">Content is classified as positive, negative, or neutral with a confidence score</p>
              </div>
              <div>
                <div className="w-10 h-10 bg-pink-600 text-white rounded-lg flex items-center justify-center font-bold mb-3">3</div>
                <h4 className="font-semibold text-gray-900 mb-2">Insights</h4>
                <p className="text-sm text-gray-600">Key terms are extracted to understand what drives customer sentiment</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
