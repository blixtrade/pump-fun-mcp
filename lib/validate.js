// The tool schemas use only flat objects and primitive property types.
function matchesType(value, type) {
  if (type === "integer") return Number.isInteger(value);
  if (type === "number") return Number.isFinite(value);
  return typeof value === type;
}

/** Validate tool arguments and supply defaults without mutating the input. */
export function validate(schema, args) {
  const validated = { ...args };

  for (const name of schema.required || []) {
    if (!Object.hasOwn(args, name)) throw new Error(`Missing required argument: ${name}`);
  }

  for (const [name, rule] of Object.entries(schema.properties || {})) {
    if (!Object.hasOwn(args, name)) {
      if (Object.hasOwn(rule, "default")) validated[name] = rule.default;
      else continue;
    }

    const value = validated[name];
    if (rule.type && !matchesType(value, rule.type)) {
      throw new Error(`${name} must be of type ${rule.type}`);
    }
    if (rule.enum && !rule.enum.includes(value)) {
      throw new Error(`Unsupported ${name}: expected one of ${rule.enum.join(", ")}`);
    }
    if (rule.minimum !== undefined && value < rule.minimum) {
      throw new Error(`${name} must be at least ${rule.minimum}`);
    }
    if (rule.maximum !== undefined && value > rule.maximum) {
      throw new Error(`${name} must be at most ${rule.maximum}`);
    }
  }

  return validated;
}
