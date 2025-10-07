# NeedMate Setup Guide

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:5173`

## Optional: OpenAI API Setup

For full AI functionality, you can set up OpenAI API integration:

1. **Get an OpenAI API key:**
   - Visit [OpenAI Platform](https://platform.openai.com/api-keys)
   - Create an account and generate an API key

2. **Create environment file:**
   Create a `.env` file in the root directory:
   ```
   VITE_OPENAI_API_KEY=your_api_key_here
   ```

3. **Restart the development server:**
   ```bash
   npm run dev
   ```

## Features Available

### Without API Key (Demo Mode)
- ✅ Interactive demo with sample problems
- ✅ Product recommendations with explanations
- ✅ Voice input functionality
- ✅ Wishlist management
- ✅ Responsive design

### With API Key (Full AI Mode)
- ✅ All demo features
- ✅ Real AI-powered intent recognition
- ✅ Dynamic product recommendations
- ✅ Personalized explanations
- ✅ Natural language processing

## Testing the App

1. **Try the demo problems:**
   - Click on "Back Pain While Working"
   - Click on "Room Looks Dull"
   - Click on "Can't Sleep Well"

2. **Test voice input:**
   - Click the microphone button
   - Allow browser permissions
   - Speak your problem

3. **Test wishlist:**
   - Click the heart icon on any product
   - Check the wishlist in the header

## Troubleshooting

### Voice Input Not Working
- Ensure you're using HTTPS or localhost
- Check browser permissions for microphone
- Try refreshing the page

### API Errors
- Verify your OpenAI API key is correct
- Check your API usage limits
- The app will fall back to demo mode if API fails

### Styling Issues
- Clear browser cache
- Ensure all CSS files are loading
- Check browser console for errors

## Next Steps

Once you have the basic app running, you can:

1. **Add more product categories**
2. **Integrate real affiliate APIs**
3. **Add user authentication**
4. **Implement smart bundling**
5. **Add theme-based suggestions**

## Support

If you encounter any issues:
1. Check the browser console for errors
2. Verify all dependencies are installed
3. Ensure Node.js version is 16 or higher
4. Try clearing npm cache: `npm cache clean --force`
