# SmartForm - Architecture & File Reference

## Application Architecture

```
┌─────────────────────────────────────────────────────┐
│                   SmartForm App                     │
│              (Docker Container - Port 3000)         │
└─────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────┐
│               React Application                     │
│              (index.js → App.js)                   │
└─────────────────────────────────────────────────────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
        ▼                  ▼                  ▼
    ┌────────┐         ┌────────┐       ┌────────────┐
    │ Routes │         │Storage │       │Components  │
    └────────┘         └────────┘       └────────────┘
        │                  │                  │
    ✓ /                 LocalStorage       * Navigation
    ✓ /form/:id         • smartforms       * Builder
    ✓ /analytics/:id    • submissions      * Renderer
                                          * Analytics
```

---

## Component Hierarchy

```
App.js (Routes & State)
│
├── Navigation.js
│   └── Header with Links
│
├── BuilderPage.js (Router: /)
│   ├── Form List (Grid)
│   │   └── Form Card
│   │       ├── Preview Button
│   │       ├── Analytics Button
│   │       └── Menu (Duplicate, Delete)
│   │
│   └── FormBuilder.js (When form selected)
│       ├── Available Fields (Draggable)
│       ├── Form Canvas (Droppable)
│       │   ├── Field Item (Draggable)
│       │   │   ├── Edit Icon
│       │   │   └── Delete Icon
│       │   └── Modal: Field Editor
│       │       ├── Label Input
│       │       ├── Type Selector
│       │       ├── Placeholder
│       │       ├── Required Switch
│       │       └── ConditionalLogicEditor
│       │           ├── Action Selector
│       │           ├── Conditions List
│       │           │   ├── Field Selector
│       │           │   ├── Operator Selector
│       │           │   └── Value Input
│       │           └── Add Condition Button
│       │
│       └── DragDropContext (react-beautiful-dnd)
│
├── FormPage.js (Router: /form/:id)
│   ├── Back Button
│   └── FormRenderer.js
│       ├── Formik Form (Validation)
│       ├── Field Components (Dynamic)
│       │   ├── Text Input
│       │   ├── Textarea
│       │   ├── Select
│       │   ├── Radio Group
│       │   ├── Checkbox
│       │   ├── Date Picker
│       │   └── Time Picker
│       ├── Conditional Logic Engine
│       │   └── checkConditionalVisibility()
│       └── Submit Button (With Formik isSubmitting)
│
└── AnalyticsPage.js (Router: /analytics/:id)
    ├── Back Button
    ├── Preview Form Button
    └── Analytics.js
        ├── Summary Cards
        │   ├── Total Submissions
        │   ├── Avg Completion Rate
        │   └── Avg Fields Completed
        │
        ├── Field Completion Rates
        │   └── ProgressBar for each field
        │
        ├── Grid Layout
        │   ├── Funnel Chart (BarChart)
        │   └── Drop-off Analysis Table
        │
        └── Response Distribution
            └── Multiple PieCharts (one per select/radio)
```

---

## Data Flow Diagram

### Form Creation Flow
```
User clicks "Create New Form"
         ↓
Modal opens for name input
         ↓
User enters name & clicks Create
         ↓
New form object created with UUID
         ↓
Added to forms array in state
         ↓
Saved to localStorage["smartforms"]
         ↓
Form editor opens for new form
```

### Field Addition Flow (Drag-Drop)
```
User drags field from available list
         ↓
DragDropContext captures event
         ↓
If drop in form canvas:
  New field object created with UUID
         ↓
Field added to form.fields array
         ↓
State updated with new fields array
         ↓
Saved to localStorage
         ↓
Component re-renders with new field
```

### Conditional Logic Flow
```
User edits field → clicks "Add Conditional Logic"
         ↓
Modal opens with conditions builder
         ↓
User adds conditions & operators
         ↓
User sets action (show/hide/skip/require)
         ↓
Logic object created & attached to field
         ↓
Field saved to form.fields
         ↓
Saved to localStorage
         ↓
When form is rendered:
  - For each field, check conditions
  - Evaluate against form values
  - Show/hide based on action
```

### Form Submission Flow
```
User fills form (FormRenderer)
         ↓
Formik validates fields
         ↓
User clicks Submit
         ↓
Formik onSubmit triggered
         ↓
Submission object created:
  - id, formId, timestamp
  - responses, completionRate
         ↓
Added to submissions array
         ↓
Saved to localStorage["submissions"]
         ↓
Success toast notification
         ↓
Navigation to home page
```

### Analytics Data Flow
```
User opens Analytics page
         ↓
Fetch form by formId
         ↓
Fetch all submissions for formId
         ↓
Calculate metrics:
  - totalSubmissions
  - avgCompletionRate
  - fieldStats (completion per field)
  - funnelData (for chart)
  - responsesByField (distribution)
         ↓
Pass to Analytics component
         ↓
Render charts & tables
         ↓
User sees live analytics
```

---

## File Reference Guide

### Core Files

| File | Purpose | Key Code |
|------|---------|----------|
| **index.js** | React entry point | `ReactDOM.createRoot()` + ChakraProvider |
| **App.js** | Main router & state | BrowserRouter, Routes, localStorage sync |
| **Navigation.js** | Header component | Logo, links, navigation |

### Pages (Router Components)

| File | Route | Purpose |
|------|-------|---------|
| **BuilderPage.js** | `/` | Form list, creation, editing |
| **FormPage.js** | `/form/:id` | Display form for user submission |
| **AnalyticsPage.js** | `/analytics/:id` | Show analytics dashboard |

### Components - Builder

| File | Purpose | Key Features |
|------|---------|--------------|
| **FormBuilder.js** | Main builder UI | Drag-drop, field management, editor modal |
| **ConditionalLogicEditor.js** | Logic configuration | Condition builder, operator selection |

### Components - Renderer

| File | Purpose | Key Features |
|------|---------|--------------|
| **FormRenderer.js** | Form display & submission | Formik validation, conditional rendering, submission |

### Components - Analytics

| File | Purpose | Key Features |
|------|---------|--------------|
| **Analytics.js** | Dashboard | Metrics, charts, tables, visualizations |

---

## State Management

### App-Level State (App.js)
```javascript
const [forms, setForms] = useState([])

// Structure:
[
  {
    id: "uuid",
    name: "Form Name",
    createdAt: "ISO string",
    updatedAt: "ISO string",
    fields: [ /* field objects */ ]
  }
]
```

### Component-Level State Examples

**BuilderPage.js**
```javascript
const [selectedForm, setSelectedForm] = useState(null)
const [newFormName, setNewFormName] = useState('')
```

**FormBuilder.js**
```javascript
const [editingField, setEditingField] = useState(null)
const [fieldConfig, setFieldConfig] = useState({})
```

**FormRenderer.js**
```javascript
// Uses Formik for form state
const formik = useFormik({
  initialValues, 
  validationSchema, 
  onSubmit
})
```

**Analytics.js**
```javascript
// Computed analytics from submissions
const analytics = useMemo(() => {
  // Calculate metrics, create chart data
}, [form, submissions])
```

---

## Key Functions & Methods

### FormBuilder.js
- `handleDragEnd(result)` - Drag-drop event handler
- `deleteField(fieldId)` - Remove field from form
- `editField(field)` - Open field editor modal
- `saveFieldConfig()` - Save field changes

### ConditionalLogicEditor.js
- `handleAddRule()` - Add new condition
- `handleUpdateRule(ruleId, updates)` - Modify condition
- `handleDeleteRule(ruleId)` - Remove condition
- `handleSaveLogic()` - Save logic to field

### FormRenderer.js
- `checkConditionalVisibility(field, formValues)` - Evaluate conditions
- `renderField(field, formik)` - Render appropriate field type
- `handleSubmit(values)` - Process form submission

### Analytics.js
- Calculated from submissions array:
  - `totalSubmissions` - Count
  - `avgCompletionRate` - Average %
  - `fieldStats` - Per-field completion
  - `funnelData` - Chart data
  - `responsesByField` - Distribution data

### BuilderPage.js
- `createNewForm()` - Create new form
- `deleteForm(formId)` - Delete form
- `duplicateForm(form)` - Clone form
- `updateSelectedForm(updatedForm)` - Save form changes

---

## LocalStorage Keys

### smartforms
Array of all forms with structure:
```javascript
[
  {
    id, name, createdAt, updatedAt,
    fields: [
      { id, type, label, required, placeholder, options, conditionalLogic }
    ]
  }
]
```

### submissions
Array of all form submissions:
```javascript
[
  {
    id, formId, timestamp,
    responses: { fieldId: value },
    completionRate: "xx.xx"
  }
]
```

---

## Styling Approach

### Chakra UI Components Used
- Box, VStack, HStack - Layout
- Button, IconButton - Actions
- Card, CardBody - Containers
- Input, Textarea, Select - Forms
- Modal, ModalOverlay, ModalContent - Dialogs
- Progress - Progress bars
- Stat, StatLabel, StatNumber - Metrics
- Grid, GridItem - Responsive layouts

### Responsive Breakpoints
- `base` - Mobile (0px+)
- `md` - Tablet (768px+)
- `lg` - Desktop (1024px+)

### Color Scheme
- Primary: Purple (`purple.600`, `purple.100`)
- Neutral: Gray (`gray.50`, `gray.500`, etc.)
- Semantic: Red (errors), Green (success)

---

## Dependencies Tree

```
smartform-frontend
├── react (18.2)
├── react-dom (18.2)
├── react-router-dom (6.20)
│   └── History management
├── react-beautiful-dnd (13.1)
│   └── Drag-drop
├── @chakra-ui/react (2.8)
│   ├── @emotion/react
│   ├── @emotion/styled
│   └── Components
├── formik (2.4)
│   └── Form state
├── yup (1.3)
│   └── Validation
├── recharts (2.10)
│   └── Charts
├── axios (1.6)
│   └── HTTP
└── uuid (9.0)
    └── ID generation
```

---

## Configuration Files

| File | Purpose |
|------|---------|
| `package.json` | Dependencies, scripts, metadata |
| `Dockerfile` | Multi-stage build, production image |
| `.dockerignore` | Docker build exclusions |
| `docker-compose.yml` | Container orchestration |
| `.env.example` | Environment variables template |
| `.gitignore` | Git exclusions |

---

## Deployment Diagram

```
                Development Flow
                
npm install → npm start → http://localhost:3000
                
          Production Flow
                
Dockerfile → docker build → Docker Image
    ↓
docker-compose.yml → docker-compose up → Container
    ↓
Port 3000 → http://localhost:3000
```

---

## Performance Optimizations

1. **React.useMemo** - Memoize expensive computations
   - Analytics calculations
   - Chart data generation

2. **Lazy Loading** - Charts render on demand
3. **Local Storage** - No network latency
4. **Efficient Re-renders** - Component structure prevents unnecessary re-renders
5. **Drag-Drop Optimization** - react-beautiful-dnd is optimized

---

## Browser API Usage

```javascript
localStorage.getItem('smartforms')    // Retrieve forms
localStorage.setItem('smartforms', JSON.stringify(forms))  // Save forms
localStorage.clear()                  // Clear all data
location.reload()                     // Page reload
Math.random().toString(36).substr(2, 9)  // Generate IDs
new Date().toISOString()              // Timestamps
```

---

## Accessibility Features

- ✅ Semantic HTML (form labels, fieldsets)
- ✅ ARIA attributes (via Chakra UI)
- ✅ Keyboard navigation (form fields)
- ✅ Color contrast (Chakra UI colors)
- ✅ Focus management
- ✅ Error announcements

---

## Security Considerations

**Current (Frontend-only):**
- ✅ No sensitive data exposure
- ✅ Data only in browser localStorage
- ✅ Form validation prevents invalid data
- ✅ File download capability for data backup

**Before Production Backend:**
- Add user authentication
- Implement CORS security
- Add rate limiting
- Sanitize inputs on backend
- Encrypt sensitive data
- Add HTTPS/TLS

---

## Testing Ready

Can be tested with:
- Jest for unit tests
- React Testing Library for component tests
- Cypress for E2E tests

Example test structure ready for implementation.

---

## Debugging Tips

### Browser DevTools
1. **Console** - Check for errors
2. **Application/Storage** - View localStorage
3. **Elements** - Inspect component rendering
4. **Network** - Monitor API calls (future)

### Redux DevTools (Future)
- Can add Redux for time-travel debugging

### Local Testing Checklist
- [ ] Form creation works
- [ ] Drag-drop adds fields
- [ ] Field editing saves changes
- [ ] Conditional logic evaluates correctly
- [ ] Form submission stores data
- [ ] Analytics calculates correctly
- [ ] Data persists after page reload
- [ ] Mobile responsive works

---

## Version History

- **v1.0.0** (Current) - Initial release
  - Complete form builder
  - Conditional logic
  - Analytics dashboard
  - Docker ready

---

## Next Phase (Backend)

When backend is ready:
1. Replace localStorage with API calls
2. Add user authentication
3. Implement data persistence on server
4. Add team collaboration
5. Enhanced analytics
6. Export capabilities

---

**Last Updated**: January 2024  
**Version**: 1.0.0  
**Status**: ✅ Production Ready
