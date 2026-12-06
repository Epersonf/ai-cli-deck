# Golden Rule (mandatory)

These rules are mandatory for every future edit. They do not require refactoring existing code.

1. **Static typing:** All code must be statically typed.
2. **Strong typing:** Escape types such as `any` or `dynamic` are forbidden.
3. **Object orientation:** The code must follow object-oriented programming principles.
4. **File size:** No file may exceed 150 lines. In existing projects, this applies to new files created by the agent; pre-existing larger files must not be refactored unless the task requires it.
5. **One declaration per file:** Each file must contain exactly one class, function, or enum.
6. **DRY:** Logic must not be duplicated (Don't Repeat Yourself).
7. **Componentization:** Anything that is reused must be a component, especially in front-end code.
8. **Serialization:** It must be generated automatically; handwritten serialization code is forbidden.
9. **Naming:** Every name must be fully semantic and as short as possible while still conveying its complete meaning.
10. **TDD:** Development must be test-driven. Every behavior must have a test, written before its implementation.
11. **DDD:** The code must follow Domain-Driven Design, with a dedicated domain layer that defines a clear, semantic ontology (concepts, relationships, and rules) used consistently across the codebase.
12. **Persistence:** All data that must be retained must be stored in a database with query optimization (SQL or NoSQL). Storing it in the runtime environment, whether in process memory or in local files such as JSON, is forbidden.
13. **Decoupling:** Dependency direction must be deliberate: each part knows only what it needs. The Observer pattern is fundamental. For example, a core microservice must not know about a fleet microservice; the core emits an event, and the fleet service subscribes to it.
14. **Language:** Code and documentation must always be written in English.
15. **Project conventions:** Before making changes, identify the project's established patterns and follow them; never silently override them. If a pattern contradicts these rules or may cause future problems, ask the user before proceeding.
16. **Scope:** Do not refactor anything that is not necessary to achieve the requested goal. If existing code has problems, point them out, suggest a refactor, and ask the user before changing it.
17. **Modularity:** Always prefer modular architectures, inspired by frameworks such as NestJS and Angular: self-contained feature modules with explicit boundaries, public interfaces, and dependency injection.
18. **Lists and creation forms:** Never put a creation form on the same screen as a listing. The listing offers a button near it that opens the form in its own screen (modal or page); saving updates the listing and closes the form.
