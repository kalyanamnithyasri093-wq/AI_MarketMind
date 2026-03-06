import { useState } from 'react';
import { Sparkles, Copy, RefreshCw, Check } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { AIEngine } from '../utils/aiEngine';

export default function AdGenerator() {
  const [formData, setFormData] = useState({
    productName: '',
    description: '',
    targetAudience: '',
    contentType: 'Video Script',
    tone: 'professional',
    language: 'English'
  });

  const [generatedContent, setGeneratedContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const contentTypes = [
    'Video Script',
    'TV Commercial Script',
    'Radio Ad Script',
    'Instagram Story',
    'LinkedIn Post',
    'Landing Page Copy',
    'Ad Slogan',
    'Social Media Post',
    'Email Campaign',
    'Product Description'
  ];
  const tones = ['professional', 'casual', 'luxury', 'playful'];
  const languages = ['English', 'Spanish', 'French', 'German', 'Chinese', 'Japanese', 'Hindi', 'Arabic'];

  const handleGenerate = () => {
    if (!formData.productName || !formData.description) return;

    setIsGenerating(true);
    
    setTimeout(() => {
      const content = AIEngine.generateAdContent(formData);
      setGeneratedContent(content);
      setIsGenerating(false);
    }, 1500);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">AI Advertisement Generator</h2>
            <p className="text-gray-600">Create professional, conversion-focused marketing scripts and content powered by AI</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Input Form */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-blue-600" />
                Content Details
              </h3>
              
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Product/Service Name *
                  </label>
                  <input
                    type="text"
                    value={formData.productName}
                    onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
                    placeholder="e.g., SmartWatch Pro"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Description *
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Describe your product features, benefits, and unique value..."
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Target Audience
                  </label>
                  <input
                    type="text"
                    value={formData.targetAudience}
                    onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                    placeholder="e.g., Tech-savvy professionals aged 25-40"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Content Type
                  </label>
                  <select
                    value={formData.contentType}
                    onChange={(e) => setFormData({ ...formData, contentType: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  >
                    {contentTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                  <p className="text-xs text-gray-500 mt-1">
                    {formData.contentType === 'Video Script' && '📹 Complete 30-second video production script'}
                    {formData.contentType === 'TV Commercial Script' && '📺 Professional TV commercial with scenes'}
                    {formData.contentType === 'Radio Ad Script' && '📻 Ready-to-record radio advertisement'}
                    {formData.contentType === 'Instagram Story' && '📱 5-story Instagram series with visuals'}
                    {formData.contentType === 'LinkedIn Post' && '💼 Professional LinkedIn post for B2B'}
                    {formData.contentType === 'Landing Page Copy' && '🌐 Complete landing page content'}
                    {formData.contentType === 'Ad Slogan' && '✨ Catchy, memorable slogan'}
                    {formData.contentType === 'Social Media Post' && '📱 Engaging social media content'}
                    {formData.contentType === 'Email Campaign' && '📧 Conversion-focused email copy'}
                    {formData.contentType === 'Product Description' && '📝 Detailed product description'}
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Tone
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {tones.map(tone => (
                      <button
                        key={tone}
                        onClick={() => setFormData({ ...formData, tone })}
                        className={`px-4 py-2 rounded-lg border-2 capitalize transition-all ${
                          formData.tone === tone
                            ? 'border-blue-600 bg-blue-50 text-blue-700'
                            : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                        }`}
                      >
                        {tone}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Language
                  </label>
                  <select
                    value={formData.language}
                    onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {languages.map(lang => (
                      <option key={lang} value={lang}>{lang}</option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={handleGenerate}
                  disabled={!formData.productName || !formData.description || isGenerating}
                  className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      Generate Content
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Generated Content */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Sparkles className="w-6 h-6 text-purple-600" />
                  Generated Content
                </h3>
                {generatedContent && (
                  <div className="flex gap-2">
                    <button
                      onClick={handleCopy}
                      className="px-4 py-2 border-2 border-gray-300 rounded-lg hover:bg-gray-50 hover:border-blue-400 transition-all flex items-center gap-2"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-green-600" />
                          <span className="text-sm font-semibold text-green-600">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span className="text-sm font-semibold">Copy</span>
                        </>
                      )}
                    </button>
                    <button
                      onClick={handleGenerate}
                      className="px-4 py-2 border-2 border-gray-300 rounded-lg hover:bg-gray-50 hover:border-purple-400 transition-all flex items-center gap-2"
                    >
                      <RefreshCw className="w-4 h-4" />
                      <span className="text-sm font-semibold">Regenerate</span>
                    </button>
                  </div>
                )}
              </div>

              {generatedContent ? (
                <>
                  <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-lg p-6 min-h-[500px] max-h-[600px] overflow-y-auto border border-blue-100">
                    <pre className="whitespace-pre-wrap font-sans text-gray-800 leading-relaxed text-sm">
                      {generatedContent}
                    </pre>
                  </div>
                  <div className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
                    <p className="text-sm text-gray-800 flex items-start gap-2">
                      <span className="text-2xl">💡</span>
                      <span>
                        <strong>Pro Tip:</strong> This is a professionally formatted {formData.contentType.toLowerCase()} 
                        ready to use! You can regenerate for different variations or adjust the tone and language for different audiences. 
                        {formData.contentType.includes('Script') && ' All scripts include production notes and timing breakdowns.'}
                      </span>
                    </p>
                  </div>
                </>
              ) : (
                <div className="bg-gradient-to-br from-gray-50 to-purple-50 rounded-lg p-12 min-h-[500px] flex items-center justify-center border border-gray-200">
                  <div className="text-center">
                    <div className="relative inline-block mb-6">
                      <Sparkles className="w-16 h-16 text-gray-400 animate-pulse" />
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        AI
                      </div>
                    </div>
                    <p className="text-gray-600 text-lg mb-2">
                      Ready to create amazing content?
                    </p>
                    <p className="text-gray-500 text-sm">
                      Fill in the details and click "Generate Content" to create professional, 
                      conversion-focused marketing copy tailored to your needs
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Features */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl shadow-sm p-6 border border-blue-200 hover:shadow-lg transition-all">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4 shadow-md">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">10+ Content Types</h4>
              <p className="text-sm text-gray-600">
                From video scripts to landing pages - create any type of marketing content
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl shadow-sm p-6 border border-purple-200 hover:shadow-lg transition-all">
              <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mb-4 shadow-md">
                <RefreshCw className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Unlimited Variations</h4>
              <p className="text-sm text-gray-600">
                Generate unlimited variations until you find the perfect message
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl shadow-sm p-6 border border-green-200 hover:shadow-lg transition-all">
              <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-4 shadow-md">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                </svg>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Multi-Language</h4>
              <p className="text-sm text-gray-600">
                Create content in 8+ languages to reach global audiences
              </p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl shadow-sm p-6 border border-orange-200 hover:shadow-lg transition-all">
              <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center mb-4 shadow-md">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Production-Ready</h4>
              <p className="text-sm text-gray-600">
                Professional scripts with timing, notes, and formatting included
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}