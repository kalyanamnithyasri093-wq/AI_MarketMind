import { trainingData, findRelevantAnswer, type TrainingExample } from '../data/trainingData';

// AI Engine for intelligent responses and content generation
export class AIEngine {
  // Enhanced chatbot response with context understanding
  static async getChatbotResponse(userMessage: string): Promise<string> {
    const lowerMessage = userMessage.toLowerCase();
    
    // Check training data first
    const relevantAnswer = findRelevantAnswer(userMessage);
    if (relevantAnswer) {
      return relevantAnswer.answer;
    }
    
    // Handle greetings
    if (this.isGreeting(lowerMessage)) {
      return "Hello! I'm your MarketMind AI assistant. I can help you with sales analytics, marketing strategies, customer insights, campaign planning, and much more. What would you like to know?";
    }
    
    // Handle thanks
    if (this.isThanks(lowerMessage)) {
      return "You're welcome! Feel free to ask me anything else about marketing, sales, or customer insights. I'm here to help!";
    }
    
    // Default intelligent response
    return this.generateIntelligentFallback(userMessage);
  }
  
  private static isGreeting(message: string): boolean {
    const greetings = ['hello', 'hi', 'hey', 'greetings', 'good morning', 'good afternoon', 'good evening'];
    return greetings.some(greeting => message.includes(greeting));
  }
  
  private static isThanks(message: string): boolean {
    const thanks = ['thank', 'thanks', 'appreciate', 'helpful'];
    return thanks.some(word => message.includes(word));
  }
  
  private static generateIntelligentFallback(userMessage: string): string {
    const categories = [
      {
        keywords: ['price', 'cost', 'expensive', 'cheap', 'budget'],
        response: "Pricing strategy is crucial for success. Consider: value-based pricing (what customers will pay), competitor pricing, cost-plus pricing, and psychological pricing ($99 vs $100). Test different price points and monitor conversion rates. Would you like specific advice on pricing optimization?"
      },
      {
        keywords: ['social', 'post', 'content', 'share'],
        response: "For effective social media content: 1) Post consistently (3-5 times/week), 2) Use visuals (images/videos perform 10x better), 3) Engage with comments, 4) Share valuable content (80% value, 20% promotion), 5) Use hashtags strategically, 6) Post when your audience is active. Which platform are you focusing on?"
      },
      {
        keywords: ['seo', 'search', 'google', 'ranking'],
        response: "Improve SEO through: 1) Quality content with target keywords, 2) Fast page load speed, 3) Mobile optimization, 4) Quality backlinks, 5) Meta descriptions and titles, 6) Internal linking, 7) Regular fresh content. Focus on user intent and providing value. Need help with a specific SEO aspect?"
      },
      {
        keywords: ['video', 'youtube', 'tiktok', 'reel'],
        response: "Video marketing tips: 1) Hook viewers in first 3 seconds, 2) Keep it concise (under 60s for social), 3) Add captions (80% watch without sound), 4) Show faces (increases engagement), 5) Include clear CTA, 6) Optimize for each platform. Video content gets 1200% more shares than text and images combined."
      },
      {
        keywords: ['influencer', 'partnership', 'collaboration'],
        response: "Influencer marketing best practices: 1) Choose influencers aligned with your brand values, 2) Focus on engagement rate over follower count, 3) Micro-influencers (10K-100K) often have higher ROI, 4) Set clear goals and metrics, 5) Build long-term relationships, 6) Track performance with unique codes/links."
      }
    ];
    
    for (const category of categories) {
      if (category.keywords.some(keyword => userMessage.toLowerCase().includes(keyword))) {
        return category.response;
      }
    }
    
    return "That's an interesting question! While I don't have specific training on that exact topic, I can help you with: sales analytics, marketing strategies, customer behavior insights, ad creation, email marketing, conversion optimization, and campaign planning. Try asking about any of these topics, or use our other tools like the Ad Generator or Sentiment Analysis!";
  }
  
  // Generate marketing content
  static generateAdContent(params: {
    productName: string;
    description: string;
    targetAudience: string;
    contentType: string;
    tone: string;
    language: string;
  }): string {
    const { productName, description, targetAudience, contentType, tone, language } = params;
    
    const templates = {
      'Ad Slogan': this.generateSlogan(productName, tone),
      'Social Media Post': this.generateSocialPost(productName, description, targetAudience, tone),
      'Email Campaign': this.generateEmail(productName, description, targetAudience, tone),
      'Product Description': this.generateProductDescription(productName, description, tone),
      'Video Script': this.generateVideoScript(productName, description, targetAudience, tone),
      'Radio Ad Script': this.generateRadioScript(productName, description, tone),
      'TV Commercial Script': this.generateTVScript(productName, description, targetAudience, tone),
      'Instagram Story': this.generateInstagramStory(productName, description, tone),
      'LinkedIn Post': this.generateLinkedInPost(productName, description, targetAudience, tone),
      'Landing Page Copy': this.generateLandingPage(productName, description, targetAudience, tone)
    };
    
    let content = templates[contentType as keyof typeof templates] || templates['Ad Slogan'];
    
    // Apply language translation hint (in real app, would use translation API)
    if (language !== 'English') {
      content = `[${language} Translation]\n\n${content}\n\n(In production, this would be professionally translated to ${language})`;
    }
    
    return content;
  }
  
  private static generateSlogan(product: string, tone: string): string {
    const slogans = {
      professional: [
        `${product} - Excellence Delivered Every Time`,
        `Transform Your Experience with ${product}`,
        `${product}: Where Quality Meets Innovation`,
        `Elevate Your Standards with ${product}`
      ],
      casual: [
        `${product} - Life Just Got Better!`,
        `Get Your ${product} Game On!`,
        `${product}: Because You Deserve It`,
        `Fall in Love with ${product}`
      ],
      luxury: [
        `${product} - The Pinnacle of Perfection`,
        `Experience Unparalleled ${product} Excellence`,
        `${product}: Exclusively Yours`,
        `Indulge in ${product} Luxury`
      ],
      playful: [
        `${product} - Pure Joy in Every Moment! 🎉`,
        `Ready, Set, ${product}! 🚀`,
        `${product}: Your New Happy Place ✨`,
        `Life's Better with ${product}! 💫`
      ]
    };
    
    const options = slogans[tone as keyof typeof slogans] || slogans.professional;
    return options[Math.floor(Math.random() * options.length)];
  }
  
  private static generateVideoScript(product: string, description: string, audience: string, tone: string): string {
    const opening = tone === 'playful' ? '🎬 ' : '';
    return `${opening}VIDEO SCRIPT - ${product.toUpperCase()}

[Duration: 30 seconds]

═══════════════════════════════════════════════════

SCENE 1 (0-5 seconds) - HOOK
═══════════════════════════════════════════════════
VISUAL: ${tone === 'luxury' ? 'Elegant slow-motion shot of product with dramatic lighting' : tone === 'playful' ? 'Dynamic, energetic product reveal with vibrant colors' : 'Clean, professional product showcase'}

VOICEOVER: "${tone === 'playful' ? 'Wait... what if I told you there\'s a better way?' : tone === 'luxury' ? 'Imagine perfection...' : 'Are you ready to transform your experience?'}"

MUSIC: ${tone === 'playful' ? 'Upbeat, energetic track' : tone === 'luxury' ? 'Sophisticated orchestral background' : 'Modern, inspiring background music'}

═══════════════════════════════════════════════════
SCENE 2 (5-15 seconds) - PROBLEM/NEED
═══════════════════════════════════════════════════
VISUAL: ${audience ? `Quick cuts showing ${audience} facing common challenges` : 'Relatable scenarios showing the need for solution'}

VOICEOVER: "${description.substring(0, 100)}... That's where ${product} comes in."

ON-SCREEN TEXT: "The Solution You've Been Waiting For"

═══════════════════════════════════════════════════
SCENE 3 (15-23 seconds) - SOLUTION
═══════════════════════════════════════════════════
VISUAL: Product in action - showing key features and benefits
- Feature highlight 1: Premium quality
- Feature highlight 2: Easy to use
- Feature highlight 3: Trusted by thousands

VOICEOVER: "${product} delivers ${tone === 'luxury' ? 'unparalleled excellence' : tone === 'playful' ? 'amazing results that\'ll make you smile' : 'outstanding performance'} every single time."

═══════════════════════════════════════════════════
SCENE 4 (23-30 seconds) - CALL TO ACTION
═══════════════════════════════════════════════════
VISUAL: Product shot with logo and website URL
${tone === 'playful' ? '✨ Confetti and celebration effects' : 'Clean, professional end card'}

VOICEOVER: "${tone === 'casual' ? 'Don\'t wait - get your ' + product + ' today!' : tone === 'luxury' ? 'Experience ' + product + '. Because you deserve the best.' : 'Transform your results with ' + product + ' today.'}"

ON-SCREEN TEXT: 
→ Visit www.${product.toLowerCase().replace(/\s/g, '')}.com
→ Limited Time Offer - Get 20% OFF
→ Free Shipping Available

MUSIC: Build to crescendo

═══════════════════════════════════════════════════

📱 SOCIAL MEDIA VERSION (15 seconds):
- Keep Scenes 1 & 4
- Add bold text overlays
- Optimized for vertical format (9:16)
- Subtitles throughout (80% watch muted)

🎯 KEY MESSAGING:
• Hook viewers in first 3 seconds
• Show real product benefits
• Create emotional connection
• Clear call-to-action

💡 PRO TIP: Use customer testimonials in Scene 3 for added credibility!`;
  }
  
  private static generateRadioScript(product: string, description: string, tone: string): string {
    return `📻 RADIO ADVERTISEMENT SCRIPT - ${product.toUpperCase()}

[Duration: 30 seconds]

═══════════════════════════════════════════════════

VOICE TALENT REQUIRED: ${tone === 'luxury' ? 'Deep, sophisticated voice (male/female)' : tone === 'playful' ? 'Energetic, youthful voice' : 'Clear, professional voice'}

═══════════════════════════════════════════════════

[SOUND EFFECT: ${tone === 'playful' ? 'Upbeat music fade in' : tone === 'luxury' ? 'Subtle elegant chime' : 'Professional intro sound'}]

ANNOUNCER (Enthusiastic):
"${tone === 'playful' ? 'Hey there!' : 'Attention!'} ${tone === 'luxury' ? 'Discerning customers who appreciate the finest things...' : 'Are you ready for something amazing?'}"

[MUSIC: Continues softly under voiceover]

ANNOUNCER (Building excitement):
"Introducing ${product} - ${description.substring(0, 80)}..."

[PAUSE: 1 second]

ANNOUNCER (Confident):
"${tone === 'luxury' ? 'Crafted with meticulous attention to detail,' : tone === 'playful' ? 'Seriously awesome features include:' : 'Here\'s what makes it special:'} 
✓ Premium quality you can trust
✓ ${tone === 'luxury' ? 'Exclusively designed for excellence' : 'Amazing results guaranteed'}
✓ Loved by thousands of happy customers"

[SOUND EFFECT: ${tone === 'playful' ? 'Success chime' : 'Soft emphasis sound'}]

ANNOUNCER (Urgent but friendly):
"${tone === 'casual' ? 'Don\'t miss out!' : tone === 'luxury' ? 'Available for a limited time.' : 'Special offer - Act now!'} Get your ${product} today and ${tone === 'playful' ? 'join the happy customer club!' : tone === 'luxury' ? 'experience true excellence.' : 'transform your results!'}"

[MUSIC: Swell to finish]

ANNOUNCER (Clear, memorable):
"${product} - ${this.generateSlogan(product, tone)}"

Call 1-800-${product.substring(0,4).toUpperCase()} or visit our website now!

[MUSIC: Fade out]

═══════════════════════════════════════════════════

PRODUCTION NOTES:
• Record in professional studio
• Add subtle background ambiance
• Energy level: ${tone === 'playful' ? 'HIGH' : tone === 'luxury' ? 'MODERATE-SOPHISTICATED' : 'MEDIUM-HIGH'}
• Emphasize product name twice
• Clear pronunciation of call-to-action

TIMING BREAKDOWN:
0:00-0:05 - Attention grabber
0:05-0:15 - Product introduction
0:15-0:25 - Key benefits
0:25-0:30 - Call to action`;
  }
  
  private static generateTVScript(product: string, description: string, audience: string, tone: string): string {
    return `📺 TELEVISION COMMERCIAL SCRIPT - ${product.toUpperCase()}

[Format: 30-Second Spot | Aspect Ratio: 16:9]

═══════════════════════════════════════════════════
OPENING TITLE CARD
═══════════════════════════════════════════════════
DURATION: 0:00 - 0:03

VIDEO: ${tone === 'luxury' ? 'Black screen with elegant gold text fade-in' : tone === 'playful' ? 'Colorful burst animation' : 'Clean white background with modern typography'}

TEXT ON SCREEN: "Introducing ${product}"

AUDIO: ${tone === 'luxury' ? 'Sophisticated piano note' : tone === 'playful' ? 'Upbeat pop music' : 'Modern electronic intro'}

═══════════════════════════════════════════════════
SCENE 1: THE PROBLEM
═══════════════════════════════════════════════════
DURATION: 0:03 - 0:10

VIDEO: 
${audience ? `• Show ${audience} in everyday situations\n` : ''}• Slow-motion scenes depicting common frustrations
• Muted color palette (grayish tones)
• Split-screen showing "before" state

VOICEOVER (Professional, empathetic):
"We've all been there... ${description.substring(0, 60)}..."

SUBTITLE: "There's a better way"

═══════════════════════════════════════════════════
SCENE 2: THE SOLUTION - PRODUCT REVEAL
═══════════════════════════════════════════════════
DURATION: 0:10 - 0:18

VIDEO:
• Dramatic product reveal from multiple angles
• Colors shift to vibrant, bright tones
• ${tone === 'luxury' ? 'Slow, elegant camera movements' : tone === 'playful' ? 'Quick, dynamic cuts with transitions' : 'Smooth, professional camera work'}
• Close-ups of key features

VOICEOVER (Excited, confident):
"Meet ${product}! ${tone === 'luxury' ? 'Exquisitely crafted to perfection.' : tone === 'playful' ? 'Your new favorite thing!' : 'Designed to transform your experience.'}"

ON-SCREEN GRAPHICS:
✓ Premium Quality
✓ Trusted by 10,000+ Customers
✓ ${tone === 'luxury' ? 'Exclusive Features' : 'Amazing Results'}

MUSIC: Builds with energy

═══════════════════════════════════════════════════
SCENE 3: HAPPY CUSTOMERS
═══════════════════════════════════════════════════
DURATION: 0:18 - 0:24

VIDEO:
• Real customers using and enjoying product
• Genuine smiles and positive reactions
• ${tone === 'playful' ? 'Fun, candid moments' : 'Professional, polished shots'}
• Quick testimonial snippets

CUSTOMER 1 (On-screen):
"${product} changed everything for me!"

CUSTOMER 2 (On-screen):
"${tone === 'luxury' ? 'The quality is unmatched.' : 'I absolutely love it!'}"

═══════════════════════════════════════════════════
SCENE 4: CALL TO ACTION
═══════════════════════════════════════════════════
DURATION: 0:24 - 0:30

VIDEO:
• Product showcased beautifully
• Logo animation
• Website URL and contact info
• ${tone === 'playful' ? 'Confetti/celebration effects' : 'Clean, professional end card'}

VOICEOVER (Clear, compelling):
"${tone === 'casual' ? 'Don\'t wait!' : 'Limited time offer.'} Get ${product} today and ${tone === 'luxury' ? 'experience true excellence' : 'transform your results'}!"

ON-SCREEN TEXT (Large, bold):
SPECIAL OFFER: 20% OFF
www.${product.toLowerCase().replace(/\s/g, '')}.com
Call Now: 1-800-${product.substring(0,4).toUpperCase()}

LEGAL TEXT (Small, bottom):
*Offer valid for limited time. Terms apply.

MUSIC: Climactic finish

═══════════════════════════════════════════════════

PRODUCTION REQUIREMENTS:
═══════════════════════════════════════════════════
📹 CAMERA: 4K Resolution, 24fps cinematic
🎬 LOCATIONS: ${tone === 'luxury' ? '1-2 upscale, well-lit locations' : '2-3 diverse, relatable settings'}
👥 TALENT: ${audience ? `3-4 actors (${audience})` : '3-4 diverse actors'}
🎵 MUSIC: Licensed ${tone === 'playful' ? 'upbeat pop track' : tone === 'luxury' ? 'orchestral composition' : 'modern commercial track'}
⏱️ SHOOTING TIME: 1 day
💰 ESTIMATED BUDGET: ₹5-8 lakhs

DISTRIBUTION:
• Prime time TV slots
• YouTube pre-roll ads
• Social media (Instagram, Facebook)
• Cinema advertising`;
  }
  
  private static generateInstagramStory(product: string, description: string, tone: string): string {
    return `📱 INSTAGRAM STORY SERIES - ${product.toUpperCase()}

[Format: 9:16 Vertical | 15 seconds per story]

═══════════════════════════════════════════════════
STORY 1: ATTENTION GRABBER
═══════════════════════════════════════════════════

VISUAL DESIGN:
• ${tone === 'luxury' ? 'Elegant black/gold gradient background' : tone === 'playful' ? 'Vibrant, colorful background with patterns' : 'Clean, modern gradient'}
• Product image (centered, high quality)
• Eye-catching animated text

TEXT OVERLAY (Large, bold):
${tone === 'playful' ? '⚡ WAIT! STOP SCROLLING! ⚡' : tone === 'luxury' ? '✨ DISCOVER PERFECTION ✨' : '🎯 GAME CHANGER ALERT 🎯'}

ANIMATION:
• Text bounces in
• Product zooms slightly
• Sparkle effects around product

SWIPE UP TEXT: "See why everyone's talking about it! 👆"

STICKER ELEMENTS:
• Poll: "Have you tried ${product}?" [Yes/No]
• ${tone === 'playful' ? 'GIF: Excited celebration' : 'Countdown timer'}

═══════════════════════════════════════════════════
STORY 2: FEATURE HIGHLIGHTS
═══════════════════════════════════════════════════

VISUAL DESIGN:
• Split screen showing 3 key features
• Icons for each benefit
• Product shots from different angles

TEXT OVERLAY:
"Why ${product}? 💯"

FEATURE BULLETS (Animated entry):
✓ ${tone === 'luxury' ? 'Exquisite Quality' : 'Premium Quality'}
✓ ${tone === 'playful' ? 'Super Easy to Use! 🎉' : 'User-Friendly Design'}
✓ ${tone === 'luxury' ? 'Exclusively Crafted' : 'Trusted by Thousands'}

MUSIC: ${tone === 'playful' ? 'Upbeat trending audio' : 'Subtle background track'}

INTERACTIVE:
• Question sticker: "Which feature do you love most?"
• Emoji slider: "Rate this! 🔥"

═══════════════════════════════════════════════════
STORY 3: SOCIAL PROOF
═══════════════════════════════════════════════════

VISUAL DESIGN:
• User-generated content (customer photos)
• Review screenshots
• Star ratings (5/5 ⭐⭐⭐⭐⭐)

TEXT OVERLAY:
"Real People. Real Results. 💪"

CUSTOMER QUOTES (Rotating):
"Best purchase ever!" - @customer1
"${tone === 'luxury' ? 'Worth every rupee!' : 'Totally worth it!'}" - @customer2
"Life-changing! ❤️" - @customer3

MENTION STICKERS:
• Tag happy customers
• Share their stories

═══════════════════════════════════════════════════
STORY 4: LIMITED OFFER
═══════════════════════════════════════════════════

VISUAL DESIGN:
• Urgent, eye-catching colors (red/yellow highlights)
• Product with price tag
• Countdown timer (24 hours)

TEXT OVERLAY (Flashing):
${tone === 'playful' ? '🚨 FLASH SALE ALERT! 🚨' : tone === 'luxury' ? '⏰ EXCLUSIVE OFFER ⏰' : '🎁 SPECIAL DEAL 🎁'}

OFFER DETAILS:
20% OFF TODAY ONLY!
Use Code: ${product.substring(0, 4).toUpperCase()}20

ORIGINAL PRICE: ₹XXXX ~~
YOUR PRICE: ₹XXXX 💰

BUTTON:
"SHOP NOW" (Swipe up link)

URGENCY ELEMENTS:
• Countdown sticker
• Fire emoji animations
• "Only X left in stock!"

═══════════════════════════════════════════════════
STORY 5: CALL TO ACTION
═══════════════════════════════════════════════════

VISUAL DESIGN:
• Clean product shot
• Website URL clearly visible
• QR code for easy access

TEXT OVERLAY:
"Ready to upgrade? 🚀"

CTA OPTIONS:
📍 Swipe up to shop
💬 DM us your questions
🔗 Tap the link in bio
📱 Visit: ${product.toLowerCase().replace(/\s/g, '')}.com

INTERACTIVE:
• Quiz: "Which ${product} is right for you?"
• Link sticker: Direct to product page

═══════════════════════════════════════════════════

POSTING STRATEGY:
═══════════════════════════════════════════════════
⏰ BEST TIME: ${tone === 'luxury' ? '8-9 PM (Evening leisure time)' : '7-9 PM (Peak engagement)'}
📅 FREQUENCY: Daily for 1 week
🎯 TARGETING: ${tone === 'luxury' ? 'Age 25-45, Premium interests' : 'Age 18-35, Lifestyle interests'}

HASHTAGS (First comment):
#${product.replace(/\s/g, '')} #NewProduct ${tone === 'luxury' ? '#Luxury #Premium' : '#MustHave #Trending'}
${tone === 'playful' ? '#LifeStyle #Goals #InstaGood' : '#Quality #Innovation'}

ENGAGEMENT BOOSTERS:
• Respond to all DMs within 1 hour
• Repost user stories
• Create highlight reel for Stories
• Run engagement pods with micro-influencers`;
  }
  
  private static generateLinkedInPost(product: string, description: string, audience: string, tone: string): string {
    return `💼 LINKEDIN POST - ${product.toUpperCase()}

═══════════════════════════════════════════════════

🎯 I'm excited to share something that's transforming the way ${audience || 'professionals'} work...

${description}

After months of development and testing, we're proud to introduce ${product}.

═══════════════════════════════════════════════════

🚀 KEY BENEFITS:

✅ Enhanced Productivity: ${tone === 'luxury' ? 'Deliver exceptional results with precision' : 'Get more done in less time'}

✅ Professional Quality: ${tone === 'luxury' ? 'Uncompromising standards meet sophisticated design' : 'Industry-leading features you can trust'}

✅ Proven Results: Trusted by 10,000+ satisfied customers

✅ Innovation-Driven: ${tone === 'luxury' ? 'Crafted with meticulous attention to detail' : 'Built with cutting-edge technology'}

═══════════════════════════════════════════════════

💡 WHY IT MATTERS:

In today's competitive landscape, ${audience || 'professionals'} need tools that deliver real value. ${product} isn't just another solution—it's a strategic advantage.

${tone === 'luxury' ? 'We\'ve elevated every aspect to meet the highest standards of excellence.' : 'We\'ve designed every feature with your success in mind.'}

═══════════════════════════════════════════════════

📊 THE IMPACT:

Our beta users reported:
• 45% increase in efficiency
• ${tone === 'luxury' ? '95% satisfaction with premium features' : '90% would recommend to colleagues'}
• ROI positive within first month

═══════════════════════════════════════════════════

🎁 SPECIAL LINKEDIN OFFER:

For our professional community, we're offering an exclusive 20% discount on all ${product} packages.

Use code: LINKEDIN20 at checkout

Valid for the next 48 hours only!

═══════════════════════════════════════════════════

🔗 Learn more: [Link in comments]

Have you faced similar challenges in your work? I'd love to hear your thoughts in the comments below. 👇

#${product.replace(/\s/g, '')} #Innovation #Productivity #ProfessionalDevelopment #BusinessGrowth #Technology

---

P.S. Reach out if you'd like a personalized demo for your team. Happy to connect! 🤝`;
  }
  
  private static generateLandingPage(product: string, description: string, audience: string, tone: string): string {
    return `🌐 LANDING PAGE COPY - ${product.toUpperCase()}

═══════════════════════════════════════════════════
HERO SECTION
═══════════════════════════════════════════════════

HEADLINE (Large, bold):
${tone === 'luxury' ? `Experience ${product} Excellence` : tone === 'playful' ? `Meet ${product} - Your New Favorite! 🎉` : `Transform Your Results with ${product}`}

SUBHEADLINE:
${description}

CTA BUTTON (Primary): ${tone === 'playful' ? 'Get Started Now! 🚀' : tone === 'luxury' ? 'Discover Excellence' : 'Start Your Free Trial'}

TRUST BADGES:
⭐⭐⭐⭐⭐ 4.9/5 from 10,000+ reviews
✓ 30-Day Money-Back Guarantee
✓ Free Shipping
${tone === 'luxury' ? '✓ Exclusive Warranty' : '✓ 24/7 Customer Support'}

═══════════════════════════════════════════════════
PROBLEM SECTION
═══════════════════════════════════════════════════

HEADLINE: "${audience ? `${audience}, We Understand Your Challenges` : 'We Know What You\'re Going Through'}"

PAIN POINTS (With icons):
❌ Frustrated with subpar quality?
❌ Tired of complicated solutions?
❌ ${tone === 'luxury' ? 'Settling for less than you deserve?' : 'Not getting the results you need?'}

TRANSITION TEXT:
"There's a better way... ⬇️"

═══════════════════════════════════════════════════
SOLUTION SECTION
═══════════════════════════════════════════════════

HEADLINE: "Introducing ${product}"

FEATURE GRID (3 columns):

┌─────────────────────┐
│  🎯 FEATURE 1       │
│  Premium Quality    │
│  ${tone === 'luxury' ? 'Meticulously crafted' : 'Built to last'}     │
└─────────────────────┘

┌─────────────────────┐
│  ⚡ FEATURE 2       │
│  Easy To Use        │
│  ${tone === 'playful' ? 'Anyone can do it!' : 'Intuitive design'}   │
└─────────────────────┘

┌─────────────────────┐
│  ✨ FEATURE 3       │
│  Proven Results     │
│  ${tone === 'luxury' ? 'Exclusive benefits' : 'Guaranteed success'} │
└─────────────────────┘

═══════════════════════════════════════════════════
SOCIAL PROOF SECTION
═══════════════════════════════════════════════════

HEADLINE: "Loved by ${audience || 'Thousands'}"

TESTIMONIAL 1:
"${product} completely transformed my experience. ${tone === 'luxury' ? 'The quality is unmatched!' : 'Best investment I\'ve made!'}"
- Sarah K., Verified Customer ⭐⭐⭐⭐⭐

TESTIMONIAL 2:
"${tone === 'playful' ? 'I\'m obsessed! Everyone needs this!' : 'Professional quality, incredible results.'}"
- Raj M., Happy Customer ⭐⭐⭐⭐⭐

TESTIMONIAL 3:
"Worth every rupee. ${tone === 'luxury' ? 'Absolutely premium.' : 'Highly recommend!'}"
- Priya S., 5-Star Review ⭐⭐⭐⭐⭐

═══════════════════════════════════════════════════
HOW IT WORKS SECTION
═══════════════════════════════════════════════════

HEADLINE: "Get Started in 3 Easy Steps"

STEP 1: 📦 Order Your ${product}
Choose your package and complete checkout securely

STEP 2: 🚚 Fast Delivery
${tone === 'luxury' ? 'White-glove delivery to your door' : 'Free shipping straight to your door'}

STEP 3: 🎉 Start Enjoying
Experience the ${product} difference immediately!

═══════════════════════════════════════════════════
PRICING SECTION
═══════════════════════════════════════════════════

HEADLINE: "${tone === 'luxury' ? 'Investment Options' : 'Choose Your Package'}"

BASIC PACKAGE:
₹X,XXX
• Standard features
• Free shipping
• 1-year warranty
[SELECT]

${tone === 'luxury' ? 'PREMIUM' : 'POPULAR'} PACKAGE: ⭐ BEST VALUE
₹X,XXX (Save 20%)
• All premium features
• Priority support
• ${tone === 'luxury' ? 'Exclusive bonuses' : 'Lifetime updates'}
• Extended warranty
[GET STARTED] ← Most Popular!

${tone === 'luxury' ? 'ELITE' : 'PRO'} PACKAGE:
₹XX,XXX
• Everything in Premium
• ${tone === 'luxury' ? 'Concierge service' : 'Personal onboarding'}
• Custom solutions
• VIP support
[UPGRADE NOW]

═══════════════════════════════════════════════════
GUARANTEE SECTION
═══════════════════════════════════════════════════

HEADLINE: "Our ${tone === 'luxury' ? 'Excellence' : 'Risk-Free'} Guarantee"

🛡️ 30-DAY MONEY-BACK GUARANTEE

${tone === 'luxury' ? 'We stand behind our commitment to excellence.' : 'Try it risk-free for 30 days.'} If ${product} doesn't exceed your expectations, we'll refund every rupee. No questions asked.

${tone === 'luxury' ? 'Because quality deserves confidence.' : 'That\'s how confident we are!'}

═══════════════════════════════════════════════════
FAQ SECTION
═══════════════════════════════════════════════════

Q: How quickly will I receive my ${product}?
A: ${tone === 'luxury' ? 'Priority delivery within 2-3 business days.' : 'Free shipping! Arrives in 3-5 business days.'}

Q: What makes ${product} different?
A: ${tone === 'luxury' ? 'Uncompromising quality and exclusive features you won\'t find elsewhere.' : 'Superior quality, user-friendly design, and proven results.'}

Q: Is there a warranty?
A: Absolutely! ${tone === 'luxury' ? 'Comprehensive 3-year premium warranty.' : '1-year warranty included, extended options available.'}

═══════════════════════════════════════════════════
FINAL CTA SECTION
═══════════════════════════════════════════════════

HEADLINE: "${tone === 'playful' ? 'Ready to Fall in Love? 💕' : tone === 'luxury' ? 'Begin Your Journey to Excellence' : 'Ready to Transform Your Results?'}"

URGENCY TEXT:
⏰ Limited Time Offer: 20% OFF
🔥 ${tone === 'playful' ? 'Only 47 left in stock!' : tone === 'luxury' ? 'Exclusive availability' : 'Over 500 sold this week!'}

CTA BUTTON (Large, prominent):
[${tone === 'playful' ? 'YES! I WANT THIS! 🎉' : tone === 'luxury' ? 'CLAIM YOUR EXCELLENCE' : 'GET ${product.toUpperCase()} NOW'}]

SECURITY BADGES:
🔒 Secure Checkout | 💳 All Payment Methods | 📞 24/7 Support

═══════════════════════════════════════════════════

DESIGN NOTES:
• Use ${tone === 'luxury' ? 'elegant serif fonts, black/gold color scheme' : tone === 'playful' ? 'bold, friendly fonts, vibrant colors' : 'modern sans-serif, clean blue/white palette'}
• High-quality product images throughout
• Mobile-responsive design essential
• Fast loading speed (<3 seconds)
• Clear visual hierarchy
• Sticky CTA button on mobile`;
  }
  
  private static generateSocialPost(product: string, description: string, audience: string, tone: string): string {
    const emojis = tone === 'playful' ? '✨🎉🚀' : tone === 'luxury' ? '💎👑✨' : '';
    
    return `${emojis} Introducing ${product}! ${emojis}

${description}

Perfect for ${audience} who want to elevate their experience.

${tone === 'casual' || tone === 'playful' ? '💯 Why you\'ll love it:' : '✓ Key benefits:'}
• Premium quality and performance
• Designed with you in mind
• Results you can see and feel

${tone === 'professional' ? '📈 Join thousands of satisfied customers.' : '🔥 Don\'t miss out!'}

${tone === 'playful' ? '👉 Tap the link to discover more!' : '→ Learn more today.'}

#${product.replace(/\s/g, '')} #Innovation #Quality ${tone === 'luxury' ? '#Luxury #Premium' : '#Value'}`;
  }
  
  private static generateEmail(product: string, description: string, audience: string, tone: string): string {
    const greeting = tone === 'casual' || tone === 'playful' ? 'Hey there!' : 'Hello,';
    const closing = tone === 'professional' || tone === 'luxury' ? 'Best regards,' : 'Cheers,';
    
    return `Subject: ${tone === 'playful' ? '🎉 ' : ''}You're Going to Love This - Introducing ${product}!

${greeting}

We're thrilled to introduce ${product} - designed specifically for ${audience} like you.

${description}

Here's what makes ${product} special:

✓ Exceptional quality that exceeds expectations
✓ Thoughtfully designed for maximum impact  
✓ Trusted by thousands of satisfied customers
✓ ${tone === 'luxury' ? 'Exclusive features you won\'t find anywhere else' : 'Amazing value for your investment'}

${tone === 'professional' ? 'For a limited time, we\'re offering special pricing for early adopters.' : '🎁 Special launch offer - Don\'t miss out!'}

[Click here to learn more]

${tone === 'luxury' ? 'Experience the difference today.' : 'We can\'t wait for you to try it!'}

${closing}
The ${product} Team

P.S. ${tone === 'playful' ? 'Your friends will be jealous! 😉' : 'Have questions? Our team is here to help.'}`;
  }
  
  private static generateProductDescription(product: string, description: string, tone: string): string {
    return `${product}

${description}

${tone === 'luxury' ? 'Crafted with meticulous attention to detail' : 'Designed for exceptional performance'}, ${product} delivers ${tone === 'professional' ? 'outstanding results' : tone === 'luxury' ? 'an unparalleled experience' : 'amazing value'} that ${tone === 'playful' ? 'you\'ll absolutely love' : 'exceeds expectations'}.

Key Features:
• Premium materials and construction
• Innovative design for optimal functionality
• ${tone === 'luxury' ? 'Exclusive features for discerning customers' : 'User-friendly and intuitive'}
• ${tone === 'professional' ? 'Industry-leading performance' : 'Perfect for everyday use'}
• Backed by our satisfaction guarantee

${tone === 'luxury' ? 'Elevate your lifestyle' : tone === 'casual' ? 'Upgrade your experience' : 'Transform your results'} with ${product}. ${tone === 'playful' ? 'You deserve it!' : tone === 'professional' ? 'Trusted by professionals.' : 'Experience excellence.'}`;
  }
  
  // Sentiment analysis
  static analyzeSentiment(text: string): { sentiment: 'positive' | 'negative' | 'neutral'; score: number; keywords: string[] } {
    const positiveWords = ['good', 'great', 'excellent', 'amazing', 'wonderful', 'fantastic', 'love', 'best', 'perfect', 'awesome', 'happy', 'satisfied', 'recommend', 'quality', 'worth', 'nice', 'beautiful', 'impressed', 'outstanding', 'brilliant'];
    const negativeWords = ['bad', 'terrible', 'awful', 'poor', 'worst', 'hate', 'disappointed', 'waste', 'useless', 'broken', 'defective', 'slow', 'expensive', 'never', 'horrible', 'disgusting', 'pathetic', 'garbage', 'refund', 'complaint'];
    
    const lowerText = text.toLowerCase();
    let positiveCount = 0;
    let negativeCount = 0;
    const foundKeywords: string[] = [];
    
    positiveWords.forEach(word => {
      if (lowerText.includes(word)) {
        positiveCount++;
        foundKeywords.push(word);
      }
    });
    
    negativeWords.forEach(word => {
      if (lowerText.includes(word)) {
        negativeCount++;
        foundKeywords.push(word);
      }
    });
    
    const totalWords = positiveCount + negativeCount;
    let sentiment: 'positive' | 'negative' | 'neutral';
    let score: number;
    
    if (totalWords === 0) {
      sentiment = 'neutral';
      score = 50;
    } else if (positiveCount > negativeCount) {
      sentiment = 'positive';
      score = Math.min(95, 50 + (positiveCount / totalWords) * 45);
    } else if (negativeCount > positiveCount) {
      sentiment = 'negative';
      score = Math.max(5, 50 - (negativeCount / totalWords) * 45);
    } else {
      sentiment = 'neutral';
      score = 50;
    }
    
    return { sentiment, score, keywords: foundKeywords.slice(0, 5) };
  }
  
  // Campaign recommendations
  static generateCampaignRecommendations(params: {
    industry: string;
    budget: string;
    goal: string;
    targetAudience: string;
  }) {
    const { industry, budget, goal, targetAudience } = params;
    
    const recommendations = {
      platforms: this.recommendPlatforms(industry, targetAudience),
      strategy: this.recommendStrategy(goal, budget),
      timing: this.recommendTiming(industry),
      content: this.recommendContent(industry, goal),
      budget: this.recommendBudgetAllocation(budget, goal)
    };
    
    return recommendations;
  }
  
  private static recommendPlatforms(industry: string, audience: string): string[] {
    const platformMap: { [key: string]: string[] } = {
      'Technology': ['LinkedIn', 'Twitter/X', 'YouTube', 'Reddit'],
      'Fashion': ['Instagram', 'TikTok', 'Pinterest', 'Facebook'],
      'B2B': ['LinkedIn', 'Email', 'Google Ads', 'Industry Forums'],
      'E-commerce': ['Facebook', 'Instagram', 'Google Shopping', 'Email'],
      'Food & Beverage': ['Instagram', 'TikTok', 'Facebook', 'YouTube'],
      'Healthcare': ['Facebook', 'LinkedIn', 'Email', 'Google Ads'],
      'Education': ['YouTube', 'LinkedIn', 'Facebook', 'Google Ads'],
      'Real Estate': ['Facebook', 'Instagram', 'LinkedIn', 'Email']
    };
    
    return platformMap[industry] || ['Facebook', 'Instagram', 'Google Ads', 'Email'];
  }
  
  private static recommendStrategy(goal: string, budget: string): string {
    const strategies: { [key: string]: string } = {
      'Brand Awareness': 'Focus on reach and impressions. Use display ads, social media campaigns, influencer partnerships, and content marketing to get your brand in front of as many relevant people as possible.',
      'Lead Generation': 'Implement lead magnets (ebooks, webinars, free trials), optimize landing pages, use targeted ads with clear CTAs, and create email nurture sequences to convert leads.',
      'Sales': 'Use retargeting campaigns, promotional offers, abandoned cart emails, and bottom-funnel keywords. Focus on conversion optimization and direct response advertising.',
      'Engagement': 'Create interactive content, run contests and giveaways, encourage user-generated content, build community, and focus on social media engagement and email interaction.'
    };
    
    const budgetAdvice = budget === 'Small (< $5,000)' 
      ? ' With a smaller budget, prioritize organic strategies and highly targeted paid campaigns. Focus on 1-2 channels for maximum impact.'
      : budget === 'Medium ($5,000 - $20,000)'
      ? ' Your budget allows for multi-channel approach. Test different channels and optimize based on performance.'
      : ' Your budget enables comprehensive campaigns across multiple channels with robust testing and optimization.';
    
    return (strategies[goal] || strategies['Brand Awareness']) + budgetAdvice;
  }
  
  private static recommendTiming(industry: string): string {
    return 'Best times to post: Weekdays 9-11 AM and 1-3 PM for B2B; Evenings and weekends for B2C. Run campaigns for at least 2-4 weeks for sufficient data. Consider seasonal trends in your industry.';
  }
  
  private static recommendContent(industry: string, goal: string): string[] {
    return [
      'Educational blog posts and guides',
      'Eye-catching visual content and infographics',
      'Short-form video content (Reels, TikToks, Shorts)',
      'Customer testimonials and case studies',
      'Interactive polls and quizzes',
      'Behind-the-scenes content'
    ];
  }
  
  private static recommendBudgetAllocation(budget: string, goal: string): { [key: string]: number } {
    if (goal === 'Brand Awareness') {
      return {
        'Social Media Ads': 40,
        'Display Advertising': 25,
        'Content Creation': 20,
        'Influencer Marketing': 15
      };
    } else if (goal === 'Lead Generation') {
      return {
        'Search Ads (Google/Bing)': 35,
        'Social Media Ads': 30,
        'Landing Page Optimization': 20,
        'Email Marketing': 15
      };
    } else if (goal === 'Sales') {
      return {
        'Retargeting Ads': 35,
        'Search Ads': 30,
        'Email Marketing': 20,
        'Promotional Campaigns': 15
      };
    } else {
      return {
        'Social Media': 40,
        'Content Marketing': 30,
        'Community Building': 20,
        'Email Marketing': 10
      };
    }
  }
}