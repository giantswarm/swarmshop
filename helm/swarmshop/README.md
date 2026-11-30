# swarmshop

SwarmShop, a demo web shop for Giant Swarm swag, used to show coding agents on the Agent Platform.

**Homepage:** <https://github.com/giantswarm/swarmshop>

## Source Code

* <https://github.com/giantswarm/swarmshop>

## Values

| Key | Type | Default | Description |
|-----|------|---------|-------------|
| image.name | string | `"giantswarm/swarmshop"` |  |
| image.tag | string | `""` | Image tag. Defaults to the chart's appVersion, which the release stamps. |
| image.pullPolicy | string | `"IfNotPresent"` |  |
| registry.domain | string | `"gsoci.azurecr.io"` |  |
| replicas | int | `1` | Number of nginx replicas. |
| route | object | `{"enabled":true,"hostnames":[],"parentRefs":[{"name":"giantswarm-default","namespace":"envoy-gateway-system"}]}` | Gateway API route to the shop. TLS is terminated at the Gateway. Rendered only where the cluster serves the HTTPRoute API; there, `hostnames` is required (the installation sets it). |
| resources.requests.cpu | string | `"10m"` |  |
| resources.requests.memory | string | `"16Mi"` |  |
| resources.limits.memory | string | `"64Mi"` |  |

## CI values

`ci/ci-values.yaml` holds the values the CI render (`helm template` in app-build-suite) needs beyond the defaults, such as a `required` value without a default.
