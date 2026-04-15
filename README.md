# SmartForm - Typeform Clone

A powerful, modern form builder with drag-and-drop functionality, advanced conditional logic, and detailed funnel analytics. Perfect for creating surveys, questionnaires, and data collection forms.

## Features

### 🎨 Form Builder
- **Drag-and-Drop Interface**: Easily add and arrange form fields
- **10+ Field Types**: Text, email, number, phone, date, time, select, radio, checkbox, textarea
- **Field Configuration**: Customize labels, placeholders, requirements, and options
- **Save & Load**: Persistent form storage using localStorage

### 🔀 Conditional Logic
- **Skip Logic**: Create branching paths (e.g., "if yes → skip to page 3")
- **Show/Hide Fields**: Conditionally display fields based on previous answers
- **Complex Conditions**: AND/OR logic with multiple conditions
- **Multiple Operators**: equals, not equals, contains, starts with, greater than, less than

### 📊 Analytics Dashboard
- **Conversion Funnel**: Track completion rates by field
- **Drop-off Analysis**: Identify where users abandon forms
- **Response Distribution**: Pie charts for multiple-choice questions
- **Key Metrics**: Total submissions, average completion rate, field insights
- **Real-time Updates**: Instant analytics as responses come in

### 🚀 Features
- **Form Preview**: Test forms before sharing
- **Form Duplication**: Clone existing forms as templates
- **Responsive Design**: Works on desktop and mobile
- **Modern UI**: Built with Chakra UI for consistent design
- **Production Ready**: Docker support for easy deployment

## Project Structure

```
smartform-project/
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Analytics/
│   │   │   │   └── Analytics.js
│   │   │   ├── Builder/
│   │   │   │   ├── FormBuilder.js
│   │   │   │   └── ConditionalLogicEditor.js
│   │   │   ├── Renderer/
│   │   │   │   └── FormRenderer.js
│   │   │   └── Navigation.js
│   │   ├── pages/
│   │   │   ├── BuilderPage.js
│   │   │   ├── FormPage.js
│   │   │   └── AnalyticsPage.js
│   │   ├── App.js
│   │   └── index.js
│   ├── Dockerfile
│   ├── .dockerignore
│   └── package.json
├── docker-compose.yml
├── .gitignore
└── README.md
```

## Tech Stack

### Frontend
- **React 18**: UI framework
- **React Router v6**: Client-side routing
- **Chakra UI**: Component library
- **react-beautiful-dnd**: Drag and drop
- **Formik + Yup**: Form handling and validation
- **Recharts**: Analytics visualization
- **Axios**: HTTP client
- **UUID**: Unique ID generation

### Deployment
- **Docker**: Containerization
- **Docker Compose**: Multi-container orchestration
- **Node.js 18**: Runtime environment

## Getting Started

### Prerequisites
- Node.js 18+ (for local development)
- Docker & Docker Compose (for containerized deployment)

### Local Development

1. **Install dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Start development server**
   ```bash
   npm start
   ```
   The app will open at `http://localhost:3000`

3. **Build for production**
   ```bash
   npm run build
   ```

### Docker Deployment

1. **Build and run with Docker Compose**
   ```bash
   docker-compose up --build
   ```

2. **Access the application**
   - Open `http://localhost:3000` in your browser

3. **Stop the application**
   ```bash
   docker-compose down
   ```

## How to Use

### Creating a Form

1. Click **"Create New Form"** button
2. Enter a form name and click **Create**
3. Drag field types from the left panel into the form builder
4. Configure each field by clicking the edit icon
5. Add conditional logic by clicking **"Add Conditional Logic"**

### Adding Conditional Logic

1. Click the edit icon on a field
2. Click **"Add Conditional Logic"**
3. Configure:
   - **Action**: Show/Hide/Skip/Require
   - **Conditions**: Set field values that trigger the action
   - **Operator**: Use ALL (AND) or ANY (OR) logic
4. Click **"Save Logic"**

### Testing Forms

1. Click **"Preview"** on any form
2. Fill out the form and test conditional logic
3. Submit to add a test submission
4. View analytics on the Analytics page

### Viewing Analytics

1. Click **"Analytics"** on a form
2. View:
   - Total submissions
   - Completion rates
   - Field completion breakdown
   - Funnel visualization
   - Response distribution for multiple-choice fields
   - Drop-off analysis

## Data Storage

### Local Storage
- **Forms**: Stored in `localStorage` under `smartforms` key
- **Submissions**: Stored in `localStorage` under `submissions` key
- **Persistence**: Data persists across browser sessions

### Example Data Structure

**Form:**
```javascript
{
  id: "uuid",
  name: "Customer Feedback",
  createdAt: "2024-01-15T10:30:00Z",
  updatedAt: "2024-01-15T10:30:00Z",
  fields: [
    {
      id: "field-uuid",
      type: "text",
      label: "Name",
      required: true,
      placeholder: "Enter your name",
      conditionalLogic: null
    }
  ]
}
```

**Submission:**
```javascript
{
  id: "submission-uuid",
  formId: "form-uuid",
  timestamp: "2024-01-15T11:00:00Z",
  responses: {
    "field-id": "value"
  },
  completionRate: "100.00"
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimization

- **Code Splitting**: Components loaded on-demand
- **Lazy Loading**: Charts render only when visible
- **Memoization**: Usememo for expensive computations
- **Local Storage**: Fast data persistence
- **Responsive Images**: Optimized for all screens

## Future Enhancements

- 🗄️ Backend API integration
- 🔐 User authentication
- 👥 Team collaboration
- 📤 CSV export
- 📧 Email notifications
- 🌐 Multi-language support
- 🎨 Custom branding/themes
- 📱 Mobile app
- 🔗 Integrations (Slack, Zapier, etc.)
- 🤖 AI-powered form suggestions

## Troubleshooting

### Issue: Docker container won't start
```bash
# Check logs
docker-compose logs frontend

# Rebuild the image
docker-compose up --build --no-cache
```

### Issue: Form data not persisting
- Check browser's localStorage is enabled
- Clear cache and try again
- Check browser console for errors

### Issue: Conditional logic not working
- Ensure the referenced field exists
- Verify the field value matches the condition
- Check the operator (AND vs OR)

## License

This project is open source and available under the MIT License.

## Support

For issues, feature requests, or questions:
- Create an issue on GitHub
- Check existing documentation
- Review the component source code

## Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

**Happy form building! 🎉**
