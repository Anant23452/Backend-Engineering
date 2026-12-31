# Architecture · Instructor references

The scenarios use fictional DevTinder workloads. Time, throughput, readiness and release thresholds are teaching assumptions. The lessons and exercises run independently of these references.

1. **Monoliths** · [Monolith First, Martin Fowler](https://martinfowler.com/bliki/MonolithFirst.html)
2. **Modular boundaries** · [Common web application architectures, Microsoft](https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/common-web-application-architectures)
3. **Microservices** · [Microservices, James Lewis and Martin Fowler](https://martinfowler.com/articles/microservices.html) and [Transactional outbox, AWS](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html)
4. **Discovery** · [Kubernetes Services](https://kubernetes.io/docs/concepts/services-networking/service/) and [probe responsibilities](https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/)
5. **Communication** · [Interservice communication, Microsoft](https://learn.microsoft.com/en-us/azure/architecture/microservices/design/interservice-communication) and [timeouts, backoff and jitter, AWS](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/)
6. **Dependency direction** · [The Clean Architecture, Robert C. Martin](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
7. **Ports and adapters** · [Hexagonal architecture, Alistair Cockburn](https://alistair.cockburn.us/hexagonal-architecture)
8. **Domain models** · [Domain analysis](https://learn.microsoft.com/en-us/azure/architecture/microservices/model/domain-analysis) and [tactical domain-driven design, Microsoft](https://learn.microsoft.com/en-us/azure/architecture/microservices/model/tactical-domain-driven-design)
9. **Projections** · [CQRS pattern, Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/patterns/cqrs)
10. **Replay** · [Event sourcing pattern, Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/patterns/event-sourcing)
11. **Service mesh** · [Istio traffic management](https://istio.io/latest/docs/concepts/traffic-management/) and [data plane modes](https://istio.io/latest/docs/overview/dataplane-modes/)
12. **Operations** · [OpenTelemetry traces](https://opentelemetry.io/docs/concepts/signals/traces/) and [Monitoring distributed systems, Google SRE](https://sre.google/sre-book/monitoring-distributed-systems/)
