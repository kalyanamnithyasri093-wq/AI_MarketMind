import { useState } from 'react';
import { Target, Lightbulb, DollarSign, Calendar, Zap } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import Sidebar from '../components/Sidebar';
import { AIEngine } from '../utils/aiEngine';

export default function CampaignRecommendations() {
  const [formData, setFormData] = useState({
    industry: 'Technology',
    budget: 'Medium ($5,000 - $20,000)',
    goal: 'Brand Awareness',
    targetAudience: ''
  });

  const [recommendations, setRecommendations] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const industries = [
    'Technology',
    'Fashion',
    'B2B',
    'E-commerce',
    'Food & Beverage',
    'Healthcare',
    'Education',
    'Real Estate'
  ];

  const budgets = [
    'Small (< $5,000)',
    'Medium ($5,000 - $20,000)',
    'Large (> $20,000)'
  ];

  const goals = [
    'Brand Awareness',
    'Lead Generation',
    'Sales',
    'Engagement'
  ];

  const handleGenerate = () => {
    setIsGenerating(true);

    setTimeout(() => {
      const recs = AIEngine.generateCampaignRecommendations(formData);
      setRecommendations(recs);
      setIsGenerating(false);
    }, 1500);
  };

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Smart Campaign Recommendations</h2>
            <p className="text-gray-600">Get AI-powered marketing campaign strategies tailored to your business</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Input Form */}
            <div className="lg:col-span-1 bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Campaign Details</h3>
              
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Industry
                  </label>
                  <select
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {industries.map(industry => (
                      <option key={industry} value={industry}>{industry}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Budget
                  </label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {budgets.map(budget => (
                      <option key={budget} value={budget}>{budget}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Campaign Goal
                  </label>
                  <select
                    value={formData.goal}
                    onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {goals.map(goal => (
                      <option key={goal} value={goal}>{goal}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Target Audience (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.targetAudience}
                    onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                    placeholder="e.g., Young professionals, 25-35"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <button
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                >
                  {isGenerating ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Generating...
                    </>
                  ) : (
                    <>
                      <Lightbulb className="w-5 h-5" />
                      Get Recommendations
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Recommendations */}
            <div className="lg:col-span-2 space-y-6">
              {!recommendations ? (
                <div className="bg-white rounded-xl shadow-sm p-12 border border-gray-100 flex items-center justify-center">
                  <div className="text-center">
                    <Target className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Ready to Plan Your Campaign?</h3>
                    <p className="text-gray-600">
                      Fill in your campaign details and get personalized AI-powered recommendations
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  {/* Recommended Platforms */}
                  <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                    <div className="flex items-center gap-2 mb-4">
                      <Zap className="w-6 h-6 text-blue-600" />
                      <h3 className="text-xl font-bold text-gray-900">Recommended Platforms</h3>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {recommendations.platforms.map((platform: string, index: number) => (
                        <div key={index} className="px-4 py-3 bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-100 rounded-lg text-center">
                          <p className="font-semibold text-gray-900">{platform}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Strategy */}
                  <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                    <div className="flex items-center gap-2 mb-4">
                      <Target className="w-6 h-6 text-purple-600" />
                      <h3 className="text-xl font-bold text-gray-900">Strategy Recommendation</h3>
                    </div>
                    <p className="text-gray-700 leading-relaxed">{recommendations.strategy}</p>
                  </div>

                  {/* Budget Allocation */}
                  <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                    <div className="flex items-center gap-2 mb-4">
                      <DollarSign className="w-6 h-6 text-green-600" />
                      <h3 className="text-xl font-bold text-gray-900">Budget Allocation</h3>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        {Object.entries(recommendations.budget).map(([channel, percentage], index) => (
                          <div key={`${channel}-${index}`} className="mb-4">
                            <div className="flex justify-between mb-2">
                              <span className="text-sm font-semibold text-gray-700">{channel}</span>
                              <span className="text-sm font-bold text-blue-600">{percentage}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full transition-all"
                                style={{ width: `${percentage}%` }}
                              ></div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div>
                        <ResponsiveContainer width="100%" height={200}>
                          <PieChart>
                            <Pie
                              data={Object.entries(recommendations.budget).map(([name, value]) => ({ name, value }))}
                              cx="50%"
                              cy="50%"
                              outerRadius={80}
                              fill="#8884d8"
                              dataKey="value"
                              label={({ name, value }) => `${value}%`}
                            >
                              {Object.entries(recommendations.budget).map(([name], index) => (
                                <Cell key={`budget-cell-${name}-${index}`} fill={COLORS[index % COLORS.length]} />
                              ))}
                            </Pie>
                            <Tooltip />
                            <Legend />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>

                  {/* Timing */}
                  <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                    <div className="flex items-center gap-2 mb-4">
                      <Calendar className="w-6 h-6 text-orange-600" />
                      <h3 className="text-xl font-bold text-gray-900">Timing Recommendations</h3>
                    </div>
                    <p className="text-gray-700 leading-relaxed">{recommendations.timing}</p>
                  </div>

                  {/* Content Ideas */}
                  <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                    <div className="flex items-center gap-2 mb-4">
                      <Lightbulb className="w-6 h-6 text-yellow-600" />
                      <h3 className="text-xl font-bold text-gray-900">Content Ideas</h3>
                    </div>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {recommendations.content.map((idea: string, index: number) => (
                        <li key={index} className="flex items-start gap-2 text-gray-700">
                          <span className="text-blue-600 mt-1">✓</span>
                          <span>{idea}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}