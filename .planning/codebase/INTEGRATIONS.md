# Integrations

## External APIs

None. No backend API calls, no REST endpoints, no GraphQL.

## Databases

None. No database connections or ORM configurations.

## Authentication

- **Mock login** in `nutrisnap-new/src/App.jsx` — accepts any email input, toggles `loggedIn` state
- No real auth provider (no Firebase Auth, Supabase, Auth0, etc.)
- No token management or session persistence

## Third-Party Services

### CDN Resources

| Resource | URL | Usage |
|----------|-----|-------|
| Google Fonts | `fonts.googleapis.com` | Fredoka, Poppins, Nunito fonts |
| Flaticon Icons | `cdn-icons-png.flaticon.com` | Floating fruit images (apple, banana, tomato) in root `App.jsx` |
| Unsplash | `images.unsplash.com` | Hero food image in `nutrisnap-new/src/App.jsx` |

### Browser APIs

| API | Location | Usage |
|-----|----------|-------|
| `navigator.mediaDevices.getUserMedia` | `nutrisnap-new/src/App.jsx` | Camera access for food scanning |
| `URL.createObjectURL` | `nutrisnap-new/src/App.jsx` | Preview uploaded food images |

## Webhooks

None configured.

## Key Observations

- The app is entirely client-side with **zero backend integrations**
- Nutrition analysis uses **random mock data** (`Math.random()`) — no actual AI/ML service
- Food scanning feature captures camera but doesn't process images
- Image upload creates a local preview but doesn't send to any server
- All external resources are static CDN assets (fonts, icons, stock photos)
