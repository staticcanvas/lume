# Lume - Development Notes and Workflow Instructions

## **Tasklist**

## **REPO INSTRUCTIONS**

**TASKS:** Work through task items in the **`devtracker-pending.md`** file. If a task is not in its proper category, move it to the correct section. If a task item is incomplete, relies on a temporary workaround rather than best practices, or represents a simple implementation instead of the ideal advanced method, add an inline comment block starting with `> **After Thought:**` or `> **Note!**` detailing alternatives, potential issues, or future design considerations.

**SKILL HARNESS:** Refer to the `fluent-ui-v1` skill for all UI/UX tasks. Refer to the `phellams-aa` skill for PowerShell automation, TUI design, and C# compilation tasks. Refer to the `phellams-htpine` skill for HTMX and Alpine.js dashboard development. Refer to the `context-source/` directory for extended project knowledge and architectural lessons learned.

**VERSIONING:** Refer to the `fluent-ui-v1` versioning strategy for SemVer tags and releases. **Git Workflow:** The build version can only be incremented by `major`, `minor`, or `patch` levels; otherwise, the validation process will fail.

**CHANGELOG:** Keep an active `CHANGELOG.md` file referring to `fluent-ui-v1` standards.

**CONTEXT DIRECTORY:** Use the `context-source/` folder to store AI-related PDRs, context files, and lessons learned. Maintain `extended-knowledge-lessons-learned-building-powershell-lume.md` as the active log of project insights, which will be compiled into the v1 knowledge base for future runs.

**DEV ENVIRONMENT AUTOMATION (`devt`):** Use the integrated `devt` utility module located at [tools/devt](file:///mnt/g/devspace/projects/web/_repo/staticcanvas/lume/tools/devt) to compile tasks, sync checkmarks/notes, generate changelogs, diff branches, and automate commit validation.

## **GIT WORKFLOW:**

## **COMMITS Structure**

```
type(scope): description

Notes:

Feature Additions:

Bug Fixes:

BREAKING CHANGES:

TESTING:

Known Issues:
```

> BREAKING CHANGE: <- triggers a major note! breaking change is the only body item that triggers a major bump type does minor and patch
> Always use conventional commits with detailed descriptions and body of the change

**BRANCHES:** Create a new branch (e.g., `feat/`, `fix/`, etc.) from `develop` or spin up an agent worktree branch under `agent/`. Use descriptive names like `feat/component/icon-improve-hash`.

**MERGE REQUESTS:** Create a Draft Merge Request (MR) in GitLab targeting `develop`. Include details on the planned change, implementation strategy, and expected outcomes.

**LABELS & ASSIGNMENT:** Assign MRs and tasks to the user specified in the git configuration. Add appropriate workflow labels and delete the source branch after merging.

**BRANCH REMINDERS:** Run `git pull origin develop` before creating a new branch or worktree directory.

**OUTSTANDING COMMITS:** If a feature is complete, commit and push outstanding changes.

**_DIFFICULTY:_** 🔴 - `very-hard` | 🟠 - `moderate` | 🟡 - `easy` | 🟢 - `very-easy`
**_SCOPE:_** 💡 - `Concepts-skip-from-task-list-unless-asked` | 🌟 - `feature-appears-only-on-primary-tasks` | 🦀 - `bug-appears-only-on-primary-bug` | 🪲 - `bug-fixed-appears-only-on-primary-bugfix` | 🩹 - `fix-only-appears-on-primary-tasks`
**_COMPLETE:_** ⏳ - `pending/not-started` | 🌀 - `working-on` | ✔️ - `partially-complete` | ❓ - `working-but-with-issues` | ✅ - `complete`
**_PRIORITY:_** 0️⃣ 1️⃣ 2️⃣ 3️⃣ 4️⃣ 5️⃣ 6️⃣ 7️⃣ 8️⃣ 9️⃣ 🔟 - `priority-of-tasks`

> Tasks should follow this convention:
>
> - [ ] {{DIFFICULTY}} {{SCOPE}} {{COMPLETE}} {{PRIORITY}} **TASK CATEGORY** - Description
>   - [ ] {{DIFFICULTY}} {{SCOPE}} {{COMPLETE}} {{PRIORITY}} **_SUB-TASK CATEGORY_** - Description
>     > **_NOTE!_** - Note content

### **Documentation/Integrations**

- [x] 🟠🌟5️⃣ **Documentatione/Integrations** - Add documented fetch, AJAX, and Axios patterns for asynchronously loaded tooltip content.

### **Documentation/Accessibility**

- [x] 🟠🌟5️⃣ **Documentation/Accessibility** - Document accessibility quality-of-life behavior including keyboard focus, Escape dismissal, ARIA relationships, reduced motion, and safe HTML.

### **Documentation/Reference**

- [x] 🟡🌟6️⃣ **Documentation/Reference** - Add FAQ and browser support documentation with tested platform assumptions.

### **Features/Motion**

- [x] 🔴🌟4️⃣ **Features/Motion** - Expand Lume motion presets using CSS transform and opacity animation patterns with reduced-motion handling.

- [ ] 🟠🌟3️⃣ **Features/Motion** - Add configurable motion intensity so users can increase or decrease animation intensity.
  > **Feature Addition:** Include a playground tooltip-text control so motion-intensity changes can be previewed with custom content.
### **Documentation/Research**

- [x] 🟠🌟6️⃣ **Documentation/Research** - Create a factual comparison of Lume, Tippy.js, Popper.js, Floating UI, and Syncfusion tooltip capabilities.

### **Issues/Positioning**

- [x] 🔴🦀✅0️⃣ **Issues/Positioning** - Fix first-render measurement so collision detection runs after the tooltip is active and measurable.
- [x] 🟠🦀✅1️⃣ **Issues/Positioning** - Add complete boundary handling with configurable padding, vertical containment, custom-container coordinates, and arrow offset correction.

### **Performance/Runtime**

- [x] 🔴🩹✅0️⃣ **Performance/Runtime** - Coalesce scroll and resize repositioning through requestAnimationFrame to avoid repeated layout work.
- [x] 🟠🌟✅1️⃣ **Performance/Runtime** - Observe active trigger and tooltip size changes with ResizeObserver and schedule a reposition.
- [x] 🟠🩹✅2️⃣ **Performance/Runtime** - Restrict MutationObserver work to an explicit root or make automatic DOM observation opt-in for large applications.
- [x] 🟠🌟✅3️⃣ **Performance/Runtime** - Add lightweight performance checks for layout reads, reposition scheduling, bundle size, and single-tooltip reuse.

### **Issues/Lifecycle**

- [x] 🔴🦀✅0️⃣ **Issues/Lifecycle** - Store trigger handlers and remove every listener during destroy to prevent retained-instance leaks.
- [x] 🟠🦀✅1️⃣ **Issues/Lifecycle** - Track pointer and focus state independently so blur, mouseleave, and delayed show/hide cannot dismiss the wrong tooltip.
- [x] 🟡🩹✅2️⃣ **Issues/Lifecycle** - Replace timestamp-only tooltip IDs with deterministic collision-resistant instance IDs.

### **Security/Content**

- [x] 🔴🩹✅0️⃣ **Security/Content** - Make text rendering the default and require explicit opt-in for trusted HTML content.
- [x] 🟠🌟✅1️⃣ **Security/Content** - Document safe rich-content boundaries and provide a small trusted-content contract without adding Markdown parsing to core.

### **Features/Content**

- [x] 🟠🌟✅1️⃣ **Features/Content** - Add a public update or refresh API for dynamic tooltip data without requiring hide/show cycles.
- [x] 🟠💡✅3️⃣ **Features/Content** - Evaluate a separate interactive popover primitive for detailed application content instead of expanding role=tooltip.
  > **Note!** Keep interactive popovers outside Lume's non-interactive tooltip core; use a dialog or popover component with focus management.

- [ ] 🟠🌟3️⃣ **Features/Content** - Define and support safe lightweight rich tooltip formatting for bold, italic, small text, and ordered lists.
### **Accessibility/Interaction**

- [x] 🟠🩹✅0️⃣ **Accessibility/Interaction** - Preserve aria-describedby, Escape dismissal, focus behavior, and non-interactive tooltip semantics across pointer and keyboard use.
- [x] 🟡🌟✅2️⃣ **Accessibility/Interaction** - Add regression coverage for focus, pointer transitions, dynamic content, reduced motion, and removed triggers.

### **DX/Configuration**

- [x] 🟠🌟✅1️⃣ **DX/Configuration** - Validate selectors and numeric options with actionable development-time diagnostics.
- [x] 🟠🌟✅2️⃣ **DX/Configuration** - Document the theme token contract, content modes, positioning boundaries, runtime lifecycle, and supported exports.
- [x] 🟡🌟✅3️⃣ **DX/Configuration** - Add examples and tests for static, asynchronous, accessible, themed, and explicitly trusted rich content.

### **Motion/Quality**

- [x] 🟡🩹✅2️⃣ **Motion/Quality** - Audit motion presets for transform/opacity performance, remove unused motion variables, and retain reduced-motion behavior.
