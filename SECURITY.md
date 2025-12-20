# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 0.0.x   | :white_check_mark: |

## Reporting a Vulnerability

**Please do not report security vulnerabilities through public GitHub issues.**

Instead, please report them via email to: [mabesiapps@gmail.com]

### What to Include

Please include the following information:

- Type of vulnerability
- Full paths of source files related to the vulnerability
- Location of the affected source code (tag/branch/commit or direct URL)
- Any special configuration required to reproduce the issue
- Step-by-step instructions to reproduce the issue
- Proof-of-concept or exploit code (if possible)
- Impact of the issue, including how an attacker might exploit it

### Response Timeline

- **Initial Response**: Within 48 hours
- **Status Update**: Within 7 days
- **Resolution Target**: Within 30 days (depending on severity)

### What to Expect

1. Confirmation of your report
2. Assessment of the vulnerability
3. A fix will be developed and tested
4. You will be notified when the fix is released
5. Public disclosure after the fix is widely deployed

## Security Best Practices

When using ControlleX:

### Persist Plugin

- Be cautious about what data you persist
- Avoid storing sensitive data (tokens, passwords) in localStorage
- Use the `blacklist` option to exclude sensitive keys
- Consider using sessionStorage for temporary sensitive data

```typescript
// DON'T persist sensitive data
persist(store, {
  key: 'app-state',
  blacklist: ['authToken', 'password', 'sensitiveData']
});
```

### State Management

- Don't store plain-text passwords in state
- Be mindful of what appears in browser DevTools
- Sanitize user input before storing in state

## Security Features

ControlleX includes:

- **Safe serialization**: Handles circular references gracefully
- **Storage availability check**: Graceful fallback when storage is unavailable
- **Error isolation**: Listener errors don't break other listeners

## Known Limitations

- localStorage is not encrypted (browser limitation)
- State is visible in browser DevTools
- No built-in state encryption (planned for future)

---

Thank you for helping keep ControlleX and its users safe!
