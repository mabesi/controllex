# Governance

This document describes the governance model for the ControlleX project.

## Project Structure

### Roles

#### Maintainers

Maintainers have full access to the repository and are responsible for:

- Reviewing and merging pull requests
- Releasing new versions
- Managing issues and discussions
- Setting project direction

**Current Maintainers:**
- [@mabesi](https://github.com/mabesi) (Creator)

#### Contributors

Contributors are anyone who:

- Submits pull requests
- Reports bugs
- Improves documentation
- Helps others in discussions

All contributors are valued and appreciated!

---

## Decision Making

### Minor Decisions

Small changes (bug fixes, documentation updates, minor improvements):

- Can be merged by any maintainer
- Should have at least one approval
- Should pass all tests

### Major Decisions

Significant changes (API changes, new features, breaking changes):

- Require discussion in GitHub Discussions or Issues
- Need consensus from maintainers
- Should be documented in design docs when complex

### Breaking Changes

Any breaking change:

- Must be discussed thoroughly
- Must have migration documentation
- Should only happen in major versions (post-1.0)
- Pre-1.0 may have breaking changes in minor versions

---

## Release Process

1. **Prepare Release**
   - Update CHANGELOG.md
   - Update version in package.json
   - Create release branch

2. **Review**
   - Run full test suite
   - Verify documentation
   - Test in real applications

3. **Release**
   - Merge to main
   - Tag the release
   - Publish to npm
   - Create GitHub release

4. **Announce**
   - Update GitHub Discussions
   - Announce on social media (if applicable)

---

## Versioning

We follow [Semantic Versioning](https://semver.org/):

- **PATCH** (x.x.X): Bug fixes, no API changes
- **MINOR** (x.X.0): New features, backward compatible
- **MAJOR** (X.0.0): Breaking changes

### Pre-1.0

While version is 0.x.x:

- API may change in minor versions
- Changes are documented in CHANGELOG
- Migration guides provided when possible

---

## Communication

- **GitHub Issues**: Bug reports and feature requests
- **GitHub Discussions**: General questions and ideas
- **Pull Requests**: Code contributions

---

## How to Become a Maintainer

Maintainers are chosen based on:

- Consistent, quality contributions
- Deep understanding of the codebase
- Alignment with project goals
- Community involvement

If you're interested, keep contributing and being helpful!

---

## Code of Conduct

All participants must follow our code of conduct:

- Be respectful and inclusive
- Welcome newcomers
- Give constructive feedback
- Focus on what's best for the community

---

## Changes to Governance

This governance document may be updated as the project evolves. Changes require consensus from maintainers.

---

*Last updated: December 2025*
