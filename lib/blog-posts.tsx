"use client"

export interface BlogPost {
  id: number
  title: string
  excerpt: string
  content: string
  date: string
  readTime: string
  tags: string[]
  slug: string
  author: {
    name: string
    avatar: string
  }
  coverImage: string
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Building Scalable Web Applications with Next.js",
    excerpt:
      "Learn how to build performant and scalable web applications using Next.js 15 and the App Router. Explore best practices for server components, data fetching, and optimization.",
    content: `
# Building Scalable Web Applications with Next.js

Next.js has revolutionized the way we build web applications. With the introduction of the App Router in Next.js 13 and its continued evolution in Next.js 15, developers now have powerful tools to create highly performant and scalable applications.

## Why Next.js for Scalable Applications?

Next.js provides several key features that make it ideal for building scalable applications:

- **Server Components**: Reduce client-side JavaScript and improve performance
- **Streaming**: Progressive rendering for faster perceived load times
- **Built-in Optimization**: Automatic image, font, and script optimization
- **Edge Runtime**: Deploy closer to your users for reduced latency

## Server Components: The Game Changer

React Server Components allow you to render components on the server, reducing the amount of JavaScript sent to the client. This is particularly beneficial for:

1. **Data Fetching**: Fetch data directly in your components without client-side overhead
2. **Security**: Keep sensitive logic and API keys on the server
3. **Performance**: Reduce bundle size and improve initial page load

\`\`\`tsx
// Server Component Example
async function BlogPost({ id }: { id: string }) {
  const post = await fetchPost(id)
  
  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </article>
  )
}
\`\`\`

## Data Fetching Best Practices

Next.js 15 introduces improved data fetching patterns:

- Use \`fetch\` with automatic request deduplication
- Implement proper caching strategies
- Leverage Incremental Static Regeneration (ISR)

## Optimization Techniques

### 1. Image Optimization

Always use the Next.js Image component for automatic optimization:

\`\`\`tsx
import Image from 'next/image'

<Image
  src="/hero.jpg"
  alt="Hero"
  width={1200}
  height={600}
  priority
/>
\`\`\`

### 2. Code Splitting

Next.js automatically code-splits your application, but you can optimize further with dynamic imports:

\`\`\`tsx
import dynamic from 'next/dynamic'

const DynamicComponent = dynamic(() => import('./HeavyComponent'))
\`\`\`

### 3. Metadata Management

Use the new Metadata API for better SEO:

\`\`\`tsx
export const metadata = {
  title: 'My App',
  description: 'An amazing Next.js application',
}
\`\`\`

## Conclusion

Building scalable applications with Next.js requires understanding its core features and best practices. By leveraging Server Components, optimizing data fetching, and following performance best practices, you can create applications that scale effortlessly.

The future of web development is here, and Next.js is leading the way.
    `,
    date: "2024-03-15",
    readTime: "8 min read",
    tags: ["Next.js", "React", "Web Development"],
    slug: "building-scalable-web-apps-nextjs",
    author: {
      name: "Your Name",
      avatar: "/placeholder-user.jpg",
    },
    coverImage: "/nextjs-development.png",
  },
  {
    id: 2,
    title: "Mastering TypeScript: Advanced Patterns",
    excerpt:
      "Dive deep into advanced TypeScript patterns including generics, conditional types, and utility types. Improve your type safety and developer experience.",
    content: `
# Mastering TypeScript: Advanced Patterns

TypeScript has become the de facto standard for building large-scale JavaScript applications. While basic TypeScript is straightforward, mastering advanced patterns can significantly improve your code quality and developer experience.

## Understanding Generics

Generics are one of the most powerful features in TypeScript, allowing you to write reusable, type-safe code.

### Basic Generic Function

\`\`\`typescript
function identity<T>(arg: T): T {
  return arg
}

const result = identity<string>("hello") // Type: string
\`\`\`

### Generic Constraints

You can constrain generics to ensure they have certain properties:

\`\`\`typescript
interface HasLength {
  length: number
}

function logLength<T extends HasLength>(arg: T): void {
  console.log(arg.length)
}

logLength("hello") // ✓ Works
logLength([1, 2, 3]) // ✓ Works
logLength(123) // ✗ Error: number doesn't have length
\`\`\`

## Conditional Types

Conditional types allow you to create types that depend on other types:

\`\`\`typescript
type IsString<T> = T extends string ? true : false

type A = IsString<string> // true
type B = IsString<number> // false
\`\`\`

### Practical Example: Extract Return Type

\`\`\`typescript
type ReturnType<T> = T extends (...args: any[]) => infer R ? R : never

function getUser() {
  return { name: "John", age: 30 }
}

type User = ReturnType<typeof getUser> // { name: string; age: number }
\`\`\`

## Utility Types

TypeScript provides several built-in utility types:

### Partial and Required

\`\`\`typescript
interface User {
  name: string
  email: string
  age: number
}

type PartialUser = Partial<User> // All properties optional
type RequiredUser = Required<User> // All properties required
\`\`\`

### Pick and Omit

\`\`\`typescript
type UserPreview = Pick<User, 'name' | 'email'> // Only name and email
type UserWithoutAge = Omit<User, 'age'> // Everything except age
\`\`\`

## Mapped Types

Create new types by transforming existing ones:

\`\`\`typescript
type Readonly<T> = {
  readonly [P in keyof T]: T[P]
}

type ReadonlyUser = Readonly<User>
// All properties are now readonly
\`\`\`

## Template Literal Types

Combine string literal types:

\`\`\`typescript
type Color = 'red' | 'blue' | 'green'
type Shade = 'light' | 'dark'

type ColorShade = \`\${Shade}-\${Color}\`
// 'light-red' | 'light-blue' | 'light-green' | 'dark-red' | 'dark-blue' | 'dark-green'
\`\`\`

## Best Practices

1. **Use strict mode**: Enable \`strict: true\` in tsconfig.json
2. **Avoid \`any\`**: Use \`unknown\` when the type is truly unknown
3. **Leverage type inference**: Let TypeScript infer types when possible
4. **Use discriminated unions**: For complex state management
5. **Document complex types**: Add JSDoc comments for better IDE support

## Conclusion

Mastering these advanced TypeScript patterns will make your code more maintainable, type-safe, and enjoyable to work with. The investment in learning these patterns pays dividends in reduced bugs and improved developer experience.
    `,
    date: "2024-03-08",
    readTime: "12 min read",
    tags: ["TypeScript", "JavaScript", "Programming"],
    slug: "mastering-typescript-advanced-patterns",
    author: {
      name: "Your Name",
      avatar: "/placeholder-user.jpg",
    },
    coverImage: "/typescript-code.png",
  },
  {
    id: 3,
    title: "The Future of Web Development: PWAs",
    excerpt:
      "Progressive Web Apps are revolutionizing how we build web applications. Discover the benefits of PWAs and how to implement them in your projects.",
    content: `
# The Future of Web Development: Progressive Web Apps

Progressive Web Apps (PWAs) represent the convergence of web and mobile app experiences. They offer the best of both worlds: the reach of the web and the capabilities of native apps.

## What Makes a PWA?

A Progressive Web App is characterized by three core features:

1. **Reliable**: Load instantly, even in uncertain network conditions
2. **Fast**: Respond quickly to user interactions with smooth animations
3. **Engaging**: Feel like a natural app on the device with immersive user experience

## Core Technologies

### Service Workers

Service workers are the backbone of PWAs, enabling offline functionality and background sync:

\`\`\`javascript
// Register service worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js')
    .then(reg => console.log('Service Worker registered'))
    .catch(err => console.error('Registration failed'))
}
\`\`\`

### Web App Manifest

The manifest.json file defines how your app appears to users:

\`\`\`json
{
  "name": "My PWA",
  "short_name": "PWA",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#000000",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    }
  ]
}
\`\`\`

## Benefits of PWAs

### 1. Offline Functionality

PWAs can work offline or on low-quality networks by caching essential resources:

- Improved user experience in areas with poor connectivity
- Reduced data usage
- Instant loading on repeat visits

### 2. Installability

Users can add PWAs to their home screen without going through an app store:

- No app store approval process
- Smaller download size
- Automatic updates

### 3. Push Notifications

Engage users with timely, relevant notifications:

\`\`\`javascript
// Request notification permission
Notification.requestPermission().then(permission => {
  if (permission === 'granted') {
    new Notification('Welcome to our PWA!')
  }
})
\`\`\`

### 4. Performance

PWAs are designed for speed:

- App shell architecture for instant loading
- Lazy loading of resources
- Efficient caching strategies

## Implementation Checklist

To build a successful PWA, ensure you have:

- ✓ HTTPS (required for service workers)
- ✓ Web app manifest
- ✓ Service worker for offline support
- ✓ Responsive design
- ✓ Fast load times (< 3 seconds)
- ✓ Cross-browser compatibility

## Real-World Success Stories

Major companies have seen significant improvements after implementing PWAs:

- **Twitter Lite**: 65% increase in pages per session
- **Pinterest**: 60% increase in core engagements
- **Starbucks**: 2x daily active users

## The Future

PWAs continue to evolve with new capabilities:

- File system access
- Bluetooth connectivity
- Advanced camera features
- Background sync
- Payment integration

## Conclusion

Progressive Web Apps represent the future of web development, offering native-like experiences without the overhead of traditional app development. As browser support continues to improve, PWAs will become increasingly important for delivering exceptional user experiences.

The question is no longer whether to build a PWA, but when to start.
    `,
    date: "2024-02-28",
    readTime: "6 min read",
    tags: ["PWA", "Web Development", "Mobile"],
    slug: "future-of-web-development-pwas",
    author: {
      name: "Your Name",
      avatar: "/placeholder-user.jpg",
    },
    coverImage: "/progressive-web-app-mobile.png",
  },
  {
    id: 4,
    title: "Optimizing React Performance",
    excerpt:
      "Practical tips and techniques for optimizing React applications. Learn about memoization, code splitting, and performance monitoring tools.",
    content: `
# Optimizing React Performance

React is fast by default, but as applications grow, performance can become a concern. This guide covers practical techniques to keep your React applications running smoothly.

## Understanding React Rendering

Before optimizing, it's crucial to understand how React renders:

1. **Reconciliation**: React compares the virtual DOM with the previous version
2. **Commit**: Changes are applied to the actual DOM
3. **Re-renders**: Components re-render when state or props change

## Memoization Techniques

### React.memo

Prevent unnecessary re-renders of functional components:

\`\`\`tsx
const ExpensiveComponent = React.memo(({ data }) => {
  return <div>{/* Complex rendering logic */}</div>
})
\`\`\`

### useMemo

Memoize expensive calculations:

\`\`\`tsx
const sortedData = useMemo(() => {
  return data.sort((a, b) => a.value - b.value)
}, [data])
\`\`\`

### useCallback

Memoize callback functions:

\`\`\`tsx
const handleClick = useCallback(() => {
  console.log('Clicked!')
}, [])
\`\`\`

## Code Splitting

Split your code into smaller chunks that load on demand:

### Route-based Splitting

\`\`\`tsx
import { lazy, Suspense } from 'react'

const Dashboard = lazy(() => import('./Dashboard'))

function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Dashboard />
    </Suspense>
  )
}
\`\`\`

### Component-based Splitting

\`\`\`tsx
const HeavyChart = lazy(() => import('./HeavyChart'))
\`\`\`

## Virtual Scrolling

For long lists, render only visible items:

\`\`\`tsx
import { FixedSizeList } from 'react-window'

function VirtualList({ items }) {
  return (
    <FixedSizeList
      height={600}
      itemCount={items.length}
      itemSize={50}
      width="100%"
    >
      {({ index, style }) => (
        <div style={style}>{items[index]}</div>
      )}
    </FixedSizeList>
  )
}
\`\`\`

## Debouncing and Throttling

Control the rate of function execution:

\`\`\`tsx
import { useDeferredValue } from 'react'

function SearchResults({ query }) {
  const deferredQuery = useDeferredValue(query)
  
  // Use deferredQuery for expensive operations
  const results = searchData(deferredQuery)
  
  return <ResultsList results={results} />
}
\`\`\`

## Performance Monitoring

### React DevTools Profiler

Use the Profiler to identify performance bottlenecks:

1. Open React DevTools
2. Go to the Profiler tab
3. Record a session
4. Analyze component render times

### Web Vitals

Monitor Core Web Vitals:

\`\`\`tsx
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals'

getCLS(console.log)
getFID(console.log)
getFCP(console.log)
getLCP(console.log)
getTTFB(console.log)
\`\`\`

## Best Practices

1. **Avoid inline functions in JSX**: They create new references on every render
2. **Use keys properly**: Stable keys help React identify which items changed
3. **Lazy load images**: Use loading="lazy" attribute
4. **Optimize bundle size**: Analyze with webpack-bundle-analyzer
5. **Use production builds**: Development builds include extra debugging code

## Common Pitfalls

### Pitfall 1: Premature Optimization

Don't optimize until you have a performance problem. Profile first, then optimize.

### Pitfall 2: Over-memoization

Memoization has overhead. Only memoize expensive operations.

### Pitfall 3: Ignoring Network Performance

Optimize API calls, use caching, and implement proper loading states.

## Conclusion

React performance optimization is about finding the right balance. Use these techniques judiciously, always measure the impact, and remember that premature optimization is the root of all evil. Focus on user experience and let data guide your optimization efforts.
    `,
    date: "2024-02-20",
    readTime: "10 min read",
    tags: ["React", "Performance", "Optimization"],
    slug: "optimizing-react-performance",
    author: {
      name: "Your Name",
      avatar: "/placeholder-user.jpg",
    },
    coverImage: "/react-performance-optimization.png",
  },
  {
    id: 5,
    title: "Modern CSS: Grid and Flexbox Mastery",
    excerpt:
      "Master modern CSS layout techniques with Grid and Flexbox. Learn when to use each and how to create responsive, maintainable layouts.",
    content: `
# Modern CSS: Grid and Flexbox Mastery

CSS Grid and Flexbox have revolutionized web layout design. Understanding when and how to use each is essential for modern web development.

## Flexbox: One-Dimensional Layouts

Flexbox excels at distributing space along a single axis (row or column).

### Basic Flexbox

\`\`\`css
.container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}
\`\`\`

### Common Flexbox Patterns

**Centering Content:**
\`\`\`css
.center {
  display: flex;
  justify-content: center;
  align-items: center;
}
\`\`\`

**Navigation Bar:**
\`\`\`css
.nav {
  display: flex;
  gap: 2rem;
  align-items: center;
}
\`\`\`

## CSS Grid: Two-Dimensional Layouts

Grid is perfect for complex layouts that need both rows and columns.

### Basic Grid

\`\`\`css
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}
\`\`\`

### Responsive Grid

\`\`\`css
.responsive-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
}
\`\`\`

## When to Use Each

**Use Flexbox for:**
- Navigation bars
- Card layouts in a row
- Centering content
- Distributing space evenly

**Use Grid for:**
- Page layouts
- Complex card arrangements
- Magazine-style layouts
- Overlapping elements

## Advanced Techniques

### Grid Areas

\`\`\`css
.layout {
  display: grid;
  grid-template-areas:
    "header header header"
    "sidebar main main"
    "footer footer footer";
  gap: 1rem;
}

.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }
.footer { grid-area: footer; }
\`\`\`

### Combining Grid and Flexbox

\`\`\`css
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
\`\`\`

## Conclusion

Mastering Grid and Flexbox gives you the tools to create any layout imaginable. Practice these patterns and you'll be building beautiful, responsive layouts in no time.
    `,
    date: "2024-02-10",
    readTime: "7 min read",
    tags: ["CSS", "Web Design", "Layout"],
    slug: "modern-css-grid-flexbox-mastery",
    author: {
      name: "Your Name",
      avatar: "/placeholder-user.jpg",
    },
    coverImage: "/css-grid-flexbox-layout.jpg",
  },
]

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug)
}

export function getAllBlogPosts(): BlogPost[] {
  return blogPosts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}
