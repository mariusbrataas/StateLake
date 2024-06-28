import React, { useEffect, useMemo, useState } from 'react';

/**
 * Empty path, used for referencing sub branches
 */
type EmptyPath = [any];

/**
 * Dispatch state update
 */
export type SetState<T> = (new_state: T | ((previous_state?: T) => T)) => T;

/**
 * Outputs of overloaded methods
 */
type ReturnOutputs<T> = {
  ensureBranch: StateLake<T>;
  getBranch: StateLake<T> | undefined;
  setState: SetState<T>;
  useBranch: StateLake<T>;
  useState: [T, SetState<T>];
  useEffect: (
    effect: (state: T, setState: SetState<T>) => void | (() => void)
  ) => void;
  use: T;
  useKeys: [keys: string[], state: T, setState: SetState<T>];
};

/**
 * Allowed output keys
 */
type ReturnKeys = keyof ReturnOutputs<any>;

/**
 * Shorthand for getting the output of a given method
 */
type GetReturn<T, Return extends ReturnKeys> = ReturnOutputs<T>[Return];

/**
 * Shift an array of string literals
 */
type ShiftTuple<Arr extends any[]> = Arr extends [arg: any, ...rest: infer U]
  ? U
  : Arr;

/**
 * Create a new version of the given type in which all ancestors of a given path
 * is guaranteed to exists
 */
type EnsurePath<T, Path extends any[]> = Path[0] extends undefined
  ? T
  : EnsurePath<NonNullable<T>[Path[0]], ShiftTuple<Path>>;

/**
 * Return never if the given type is primitive, else return the given key
 */
type CheckPrimitives<T, key> = T extends string | number | boolean
  ? never
  : key;

/**
 * Shorthand for getting the available keys of a type
 */
type Keys<T> = keyof NonNullable<T>;

/**
 * Path overloader.
 *
 * `f` is overloaded with all different paths that exists in a nested object type.
 * Returns the function with overloaded parameters, as well as it's return type at
 * the given path.
 */
interface Overloader<T, Return extends ReturnKeys> {
  f(): GetReturn<EnsurePath<T, []>, Return>;
  f<K0 extends Keys<T>>(
    ...key: [CheckPrimitives<T, K0>]
  ): GetReturn<EnsurePath<T, [K0]>, Return>;
  f<K0 extends Keys<T>, K1 extends Keys<EnsurePath<T, [K0]>>>(
    ...key: [CheckPrimitives<T, K0>, CheckPrimitives<EnsurePath<T, [K0]>, K1>]
  ): GetReturn<EnsurePath<T, [K0, K1]>, Return>;
  f<
    K0 extends Keys<T>,
    K1 extends Keys<EnsurePath<T, [K0]>>,
    K2 extends Keys<EnsurePath<T, [K0, K1]>>
  >(
    ...key: [
      CheckPrimitives<T, K0>,
      CheckPrimitives<EnsurePath<T, [K0]>, K1>,
      CheckPrimitives<EnsurePath<T, [K0, K1]>, K2>
    ]
  ): GetReturn<EnsurePath<T, [K0, K1, K2]>, Return>;
  f<
    K0 extends Keys<T>,
    K1 extends Keys<EnsurePath<T, [K0]>>,
    K2 extends Keys<EnsurePath<T, [K0, K1]>>,
    K3 extends Keys<EnsurePath<T, [K0, K1, K2]>>
  >(
    ...key: [
      CheckPrimitives<T, K0>,
      CheckPrimitives<EnsurePath<T, [K0]>, K1>,
      CheckPrimitives<EnsurePath<T, [K0, K1]>, K2>,
      CheckPrimitives<EnsurePath<T, [K0, K1, K2]>, K3>
    ]
  ): GetReturn<EnsurePath<T, [K0, K1, K2, K3]>, Return>;
  f<
    K0 extends Keys<T>,
    K1 extends Keys<EnsurePath<T, [K0]>>,
    K2 extends Keys<EnsurePath<T, [K0, K1]>>,
    K3 extends Keys<EnsurePath<T, [K0, K1, K2]>>,
    K4 extends Keys<EnsurePath<T, [K0, K1, K2, K3]>>
  >(
    ...key: [
      CheckPrimitives<T, K0>,
      CheckPrimitives<EnsurePath<T, [K0]>, K1>,
      CheckPrimitives<EnsurePath<T, [K0, K1]>, K2>,
      CheckPrimitives<EnsurePath<T, [K0, K1, K2]>, K3>,
      CheckPrimitives<EnsurePath<T, [K0, K1, K2, K3]>, K4>
    ]
  ): GetReturn<EnsurePath<T, [K0, K1, K2, K3, K4]>, Return>;
  f<
    K0 extends Keys<T>,
    K1 extends Keys<EnsurePath<T, [K0]>>,
    K2 extends Keys<EnsurePath<T, [K0, K1]>>,
    K3 extends Keys<EnsurePath<T, [K0, K1, K2]>>,
    K4 extends Keys<EnsurePath<T, [K0, K1, K2, K3]>>,
    K5 extends Keys<EnsurePath<T, [K0, K1, K2, K3, K4]>>
  >(
    ...key: [
      CheckPrimitives<T, K0>,
      CheckPrimitives<EnsurePath<T, [K0]>, K1>,
      CheckPrimitives<EnsurePath<T, [K0, K1]>, K2>,
      CheckPrimitives<EnsurePath<T, [K0, K1, K2]>, K3>,
      CheckPrimitives<EnsurePath<T, [K0, K1, K2, K3]>, K4>,
      CheckPrimitives<EnsurePath<T, [K0, K1, K2, K3, K4]>, K5>
    ]
  ): GetReturn<EnsurePath<T, [K0, K1, K2, K3, K4, K5]>, Return>;
  f<
    K0 extends Keys<T>,
    K1 extends Keys<EnsurePath<T, [K0]>>,
    K2 extends Keys<EnsurePath<T, [K0, K1]>>,
    K3 extends Keys<EnsurePath<T, [K0, K1, K2]>>,
    K4 extends Keys<EnsurePath<T, [K0, K1, K2, K3]>>,
    K5 extends Keys<EnsurePath<T, [K0, K1, K2, K3, K4]>>,
    K6 extends Keys<EnsurePath<T, [K0, K1, K2, K3, K4, K5]>>
  >(
    ...key: [
      CheckPrimitives<T, K0>,
      CheckPrimitives<EnsurePath<T, [K0]>, K1>,
      CheckPrimitives<EnsurePath<T, [K0, K1]>, K2>,
      CheckPrimitives<EnsurePath<T, [K0, K1, K2]>, K3>,
      CheckPrimitives<EnsurePath<T, [K0, K1, K2, K3]>, K4>,
      CheckPrimitives<EnsurePath<T, [K0, K1, K2, K3, K4]>, K5>,
      CheckPrimitives<EnsurePath<T, [K0, K1, K2, K3, K4, K5]>, K6>
    ]
  ): GetReturn<EnsurePath<T, [K0, K1, K2, K3, K4, K5, K6]>, Return>;
  f<
    K0 extends Keys<T>,
    K1 extends Keys<EnsurePath<T, [K0]>>,
    K2 extends Keys<EnsurePath<T, [K0, K1]>>,
    K3 extends Keys<EnsurePath<T, [K0, K1, K2]>>,
    K4 extends Keys<EnsurePath<T, [K0, K1, K2, K3]>>,
    K5 extends Keys<EnsurePath<T, [K0, K1, K2, K3, K4]>>,
    K6 extends Keys<EnsurePath<T, [K0, K1, K2, K3, K4, K5]>>,
    K7 extends Keys<EnsurePath<T, [K0, K1, K2, K3, K4, K5, K6]>>
  >(
    ...key: [
      CheckPrimitives<T, K0>,
      CheckPrimitives<EnsurePath<T, [K0]>, K1>,
      CheckPrimitives<EnsurePath<T, [K0, K1]>, K2>,
      CheckPrimitives<EnsurePath<T, [K0, K1, K2]>, K3>,
      CheckPrimitives<EnsurePath<T, [K0, K1, K2, K3]>, K4>,
      CheckPrimitives<EnsurePath<T, [K0, K1, K2, K3, K4]>, K5>,
      CheckPrimitives<EnsurePath<T, [K0, K1, K2, K3, K4, K5]>, K6>,
      CheckPrimitives<EnsurePath<T, [K0, K1, K2, K3, K4, K5, K6]>, K7>
    ]
  ): GetReturn<EnsurePath<T, [K0, K1, K2, K3, K4, K5, K6, K7]>, Return>;
  f<
    K0 extends Keys<T>,
    K1 extends Keys<EnsurePath<T, [K0]>>,
    K2 extends Keys<EnsurePath<T, [K0, K1]>>,
    K3 extends Keys<EnsurePath<T, [K0, K1, K2]>>,
    K4 extends Keys<EnsurePath<T, [K0, K1, K2, K3]>>,
    K5 extends Keys<EnsurePath<T, [K0, K1, K2, K3, K4]>>,
    K6 extends Keys<EnsurePath<T, [K0, K1, K2, K3, K4, K5]>>,
    K7 extends Keys<EnsurePath<T, [K0, K1, K2, K3, K4, K5, K6]>>,
    K8 extends Keys<EnsurePath<T, [K0, K1, K2, K3, K4, K5, K6, K7]>>
  >(
    ...key: [
      CheckPrimitives<T, K0>,
      CheckPrimitives<EnsurePath<T, [K0]>, K1>,
      CheckPrimitives<EnsurePath<T, [K0, K1]>, K2>,
      CheckPrimitives<EnsurePath<T, [K0, K1, K2]>, K3>,
      CheckPrimitives<EnsurePath<T, [K0, K1, K2, K3]>, K4>,
      CheckPrimitives<EnsurePath<T, [K0, K1, K2, K3, K4]>, K5>,
      CheckPrimitives<EnsurePath<T, [K0, K1, K2, K3, K4, K5]>, K6>,
      CheckPrimitives<EnsurePath<T, [K0, K1, K2, K3, K4, K5, K6]>, K7>,
      CheckPrimitives<EnsurePath<T, [K0, K1, K2, K3, K4, K5, K6, K7]>, K8>
    ]
  ): GetReturn<EnsurePath<T, [K0, K1, K2, K3, K4, K5, K6, K7, K8]>, Return>;
}

/**
 * Get overloaded function
 */
type Overload<T, Return extends ReturnKeys> = Overloader<T, Return>['f'];

/**
 * Check if argument is nullish (null or undefined)
 */
function nullish<T extends any>(arg: T) {
  return (arg === undefined || arg === null) as T extends undefined
    ? true
    : T extends null
    ? true
    : false;
}

/**
 * Counter.
 * Rather than storing the same state many times in multiple different hooks,
 * every hook stores the same number. This still triggers re-render with updated state.
 *
 * Note: For this utility, an assumption has been made that the count won't ever
 * exceed the `Number.MAX_SAFE_INTEGER`.
 */
const counter = (function () {
  var count = -(2 ** 31 - 1);
  return () => count++;
})();

/**
 * Mapped component properties
 */
type MapProps<T = any> = {
  branch: StateLake<T[keyof T]>;
  parent: StateLake<T>;
  idx: number;
  keys: string[];
};

/**
 * Mapped branch properties
 */
type MapBranchProps<T, Props> = {
  parent: StateLake<T>;
  Component: (props: Props & MapProps<T>) => JSX.Element;
  keys?: string[];
} & Omit<Props, keyof MapProps<T>>;

/**
 * Unsubscribe function
 */
type Unsubscribe = () => void;

/**
 * # StateLake
 *
 * ## A State Management Tool for React Applications.
 *
 * StateLake provides a hierarchical state management solution designed to simplify
 * the process of state management in React applications. It allows for the creation of
 * shallow states, and deeply nested state trees, where state can be efficiently shared and
 * managed across different components without the need for prop drilling or context hell.
 *
 * Note: StateLake is designed to be flexible and scalable, making it suitable for
 * managing state in small to large React applications.
 *
 * ### Features:
 * - **Hierarchical State Management:** Organize your application's state in a tree-like
 *   structure, enabling more intuitive state sharing and isolation.
 * - **Efficient Updates:** StateLake ensures that only components connected to the relevant
 *   parts of the state tree re-render.
 * - **Easy Integration:** Works seamlessly with React components, hooks, and functional
 *   programming patterns.
 *
 * ### Main Methods:
 * - `setState("path")(newState)`: Updates the state at the specified path.
 * - `useState("path")`: Connects a React component to the state at the specified path,
 *   similar to React's useState.
 * - `useBranch("path")`: Returns a memoized reference to the branch at the given path,
 *   automatically updating if the path changes.
 * - `delete()`: Detaches the current branch from the state tree, allowing for cleanup.
 *
 * Usage examples:
 * ```typescript
 * // Creating a new StateLake instance with initial state:
 * const initialState = { user: { name: "John Doe", age: 30 } };
 * const store = new StateLake(initialState);
 *
 * // Accessing state:
 * const userName = store.use("user", "name"); // Accessing state (reactive, can only be used within a component)
 * const userName = store.state.user.name; // Accessing state directly
 *
 * // Setting state
 * const setUserName = store.setState("user", "name"); // Function for setting user name
 * setUserName("Jane Doe"); // Set user name
 * store.setState("user", "name")("Jane Doe"); // A shorthand for setting user name
 *
 * // Another way to set state.
 * // Note how the rest of the user data is required here. That's because we're changing the state higher up in the store
 * const setUser = store.setState("user"); // Function to set user data
 * setUser({ name: "Jane Doe", age: store.state.user.age }); // Setting user data
 *
 * // While updating state we can also access the previous state:
 * setUser(previousUserState => ({ name: "Jane Doe", age: previousUserState.age }));
 *
 * // Utilizing StateLake with components:
 * function UserProfile() {
 *   const [user, setUser] = store.useState("user");
 *   return (
 *     <div>
 *       <p>Name: {user.name}</p>
 *       <p>Age: {user.age}</p>
 *       <button onClick={() => setUser({ name: user.name, age: user.age + 1 })}>
 *         Increment Age
 *       </button>
 *     </div>
 *   )
 * }
 *
 * // Another way of creating the same component:
 * function UserProfile() {
 *   const name = store.use("user", "name");
 *   const [age, setAge] = store.useState("user", "age");
 *   return (
 *     <div>
 *       <p>Name: {name}</p>
 *       <p>Age: {age}</p>
 *       <button onClick={() => setAge(previousState => previousState + 1)}>
 *         Increment Age
 *       </button>
 *     </div>
 *   )
 * }
 *
 * // We can also get states from the user "branch" like this:
 * function UserProfile() {
 *   const userBranch = store.useBranch("user"); // StateLake<{ user: string; age: number }>
 *
 *   const name = userBranch.use("name");
 *   const [age, setAge] = userBranch.useState("user", "age");
 *
 *   return (
 *     <div>
 *       <p>Name: {name}</p>
 *       <p>Age: {age}</p>
 *       <button onClick={() => setAge(previousState => previousState + 1)}>
 *         Increment Age
 *       </button>
 *     </div>
 *   )
 * }
 * ```
 */
export class StateLake<T = any> {
  /**
   * Get an existing branch.
   *
   * Recursively propagates through the branch tree to retrieve the branch
   * at the given path. Returns `undefined` if the branch does not already exist.
   */
  private static getBranch<T>(
    branch: StateLake<T> | undefined,
    path: string[]
  ): StateLake | undefined {
    if (!branch) return undefined;
    const prop = path[0] as keyof T | undefined;
    return prop === undefined
      ? branch
      : StateLake.getBranch(branch.branches[prop], path.slice(1));
  }

  /**
   * Ensure branch exists.
   *
   * Recursively propagate through the state tree to retrieve the branch at the
   * given path. Missing branches will be created along the way.
   */
  private static ensureBranch<T>(
    branch: StateLake<T>,
    path: string[]
  ): StateLake {
    const prop = path[0] as keyof T | undefined;
    return prop === undefined
      ? branch
      : StateLake.ensureBranch(
          branch.branches[prop] ||
            (branch.branches[prop] = new StateLake(
              branch.state?.[prop] as NonNullable<T>[keyof T],
              branch,
              prop as string
            )),
          path.slice(1)
        );
  }

  /**
   * Change state.
   */
  private static changeState<T>(branch: StateLake<T>, new_state: T) {
    // Set current state
    branch.current_state = new_state;

    // Trigger listeners
    branch.listeners.forEach(listener => listener(new_state));
  }

  /**
   * Update the parent of a given branch.
   *
   * If the given branch is either being deleted, or not yet tracked by `this` branch, the current state object
   * will be updated.
   */
  private static updateParentState<T>(branch: StateLake<T>) {
    // Get parent, or return if it doesn't exists
    const parent = branch.parent as StateLake<any>;
    if (!parent) return;

    // Helper variables
    const got_key = parent.state && branch?.key in parent.state;

    // Does the state need to re-attach to parent state object?
    var add_or_remove = false;

    // Handle add/remove branch
    if (branch.state === null) {
      // Remove branch?
      if (got_key) {
        // Ensure re-attachment
        add_or_remove = true;

        // Change state
        const { [branch.key]: remove_state, ...new_state } = parent.state || {};
        StateLake.changeState(parent, new_state);

        // Remove from branches
        const { [branch.key]: remove_branch, ...new_branches } =
          parent.branches;
        parent.branches = new_branches;
      }
    } else {
      // Add branch?
      if (!got_key) {
        // Ensure re-attachment
        add_or_remove = true;

        // Change state
        StateLake.changeState(parent, {
          ...parent.state,
          [branch.key]: branch.state
        });
      }
    }

    // Update parent if branch is being added or removed, else mutate state
    if (add_or_remove) {
      StateLake.updateParentState(parent);
    } else {
      parent.state[branch.key] = branch.state;
    }
  }

  /**
   * Update state.
   *
   * Things that happen here:
   * 1. The current state object needs to be replaced.
   * 2. The parent needs to get a reference to the new state object.
   * 3. Any sub-branches needs to be notified about the change in order to
   * re-attach to the current state object, as well as triggering their own hooks.
   */
  private static updateState<T>(
    branch: StateLake<T>,
    new_state: T,
    parent_updated?: boolean
  ) {
    // Should update?
    const do_update = parent_updated || new_state !== branch.state;

    // Update state and notify parent
    if (do_update) {
      StateLake.changeState(branch, new_state);
      if (!parent_updated) StateLake.updateParentState(branch);
    }

    // Recurse down branches
    if (!nullish(new_state))
      (Object.keys(branch.branches) as (keyof T)[]).forEach(key => {
        const sub_branch = branch.branches[key];
        if (sub_branch)
          StateLake.updateState(
            sub_branch,
            (key in new_state ? new_state[key] : null) as any,
            do_update
          );
      });

    // Return the newest state
    return branch.state;
  }

  /**
   * Logic for `StateLake.updateState`
   */
  private static handleUpdateState<T>(
    branch: StateLake<T>,
    new_state: Parameters<SetState<T>>[0]
  ) {
    return StateLake.updateState(
      branch,
      typeof new_state === 'function'
        ? (new_state as (prev_state: T) => T)(branch.state)
        : (new_state as T)
    );
  }

  /**
   * Logic for `StateLake.useState`
   */
  private static useStateHandler<T>(branch: StateLake<T>) {
    // Create hook
    const setState = useState(branch.state)[1];

    // Register hook
    useEffect(() => {
      // Attach hook
      const unsubscribe = branch.onChange(setState);

      // Detach hook on component unmount
      return unsubscribe;
    }, [branch.id, setState]);

    // Return
    return [branch.state, branch.updateState] as ReturnOutputs<T>['useState'];
  }

  /**
   * Mapped branch
   */
  private static MappedBranch<T, Props>({
    idx,
    id,
    parent,
    Component,
    additionalProps,
    keys
  }: {
    idx: number;
    id: string;
    parent: StateLake<T>;
    Component: React.ComponentType<Props & MapProps<T>>;
    additionalProps: Omit<Props, keyof MapProps<T>>;
    keys: string[];
  }) {
    // Branch
    const branch = parent.useBranch(id as any);

    // Render
    return (
      <Component
        branch={branch}
        parent={parent}
        idx={idx}
        keys={keys}
        {...(additionalProps as any)}
      />
    );
  }

  /**
   * Efficiently map all sub-branches of a StateLake object, and pass the corresponding
   * branches to the given component.
   */
  private static MapBranch<T, P>({
    parent,
    Component,
    keys,
    ...props
  }: MapBranchProps<T, P>) {
    // Identifier - Helps prevent duplicate keys in the dom
    const identifier = useMemo(
      () => `${parent.id}_${counter().toString(36)}`,
      [parent.id]
    );

    // Keys
    const stateKeys = parent.useKeys()[0];
    const selectedKeys = keys || stateKeys;

    // Memoized child nodes
    return useMemo(
      () => (
        <>
          {selectedKeys.map((key: any, idx) => (
            <StateLake.MappedBranch
              key={`${identifier}_${key}_${parent.ensureBranch(key).id}`}
              idx={idx}
              id={key}
              parent={parent}
              Component={Component}
              keys={selectedKeys}
              additionalProps={props as any}
            />
          ))}
        </>
      ),
      [identifier, Component, selectedKeys, ...Object.values(props)]
    );
  }

  /**
   * Unique identifier
   */
  private readonly id: string = counter().toString(36);

  /**
   * Current state
   */
  private current_state: T;

  /**
   * A list containing all hooks connected to this branch.
   */
  private listeners: ((state: T) => void)[] = [];

  /**
   * References to all sub-branches of this branch.
   */
  private branches: {
    [key in Keys<T>]?: StateLake<NonNullable<T>[key]>;
  } = {};

  /**
   * Initialize a new StateLake.
   *
   * An initial state object needs to be provided.
   *
   * @param initial_state
   */
  constructor(
    initial_state: T | (() => T),

    /**
     * Reference to parent of this branch (if any).
     * - Do not provide this parameter to the constructor.
     */
    readonly parent?: StateLake<any>,

    /**
     * The key used by the parent of this branch (if any) to reference this branch.
     * If the branch is at the very top of the store, this will be `""`.
     * - Do not provide this parameter to the constructor.
     */
    readonly key = ''
  ) {
    this.current_state =
      typeof initial_state === 'function'
        ? (initial_state as () => T)()
        : (initial_state as T);
  }

  /**
   * The current state object of this branch.
   * If changes are made to the state object without using the StateLake api,
   * those changes won't be tracked by react.
   */
  get state() {
    return this.current_state;
  }

  /**
   * Set the current state and update all connected components
   */
  set state(new_state: T) {
    this.updateState(new_state);
  }

  /**
   * Reference to the StateLake-object at the top of the store.
   */
  readonly top: StateLake<any> = this.parent?.top || this;

  /**
   * Full path from the top of the store to this branch.
   */
  get path(): string[] {
    return this.parent ? [...this.parent.path, this.key] : [];
  }

  /**
   * Get keys
   *
   * Return all keys of the current state object.
   */
  get keys(): string[] {
    return this.state ? Object.keys(this.state) : [];
  }

  /**
   * Registers a listener function to be called whenever the state changes.
   *
   * @param listener - The listener function to be called when the state changes.
   * @returns A function that can be called to unregister the listener.
   */
  onChange = (listener: (state: T) => void): Unsubscribe => {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(test => test !== listener);
    };
  };

  /**
   * Update state
   */
  private updateState: SetState<T> = new_state =>
    StateLake.handleUpdateState(this, new_state);

  /**
   * Delete branch.
   *
   * This will not actually delete StateLake-objects, but they will be detached
   * from the state tree. Unless the user keeps some reference to them, they should
   * be collected by the garbage collector.
   */
  delete = () => {
    StateLake.updateState(this as any, null);
  };

  /**
   * Get branch at a given path relative to `this` branch.
   *
   * The branch will be created if it does not already exist.
   *
   * This is not a memoized reference, and thus it will be recalculated every
   * time this function is called.
   *
   * @param {String} path Relative path of branch
   */
  ensureBranch: Overload<T, 'ensureBranch'> = (...path: string[]) =>
    StateLake.ensureBranch(this, path);

  /**
   * Get branch at a given path relative to the `top` branch.
   * The branch will be created if it does not already exist.
   *
   * Note that the type of this branch can not be automatically inferred.
   * If you know the type of the branch, you can specify it like this:
   * ```typescript
   * // This will return an object of type StateLake<MyType>
   * branch.ensureBranchAtPath<MyType>("path", "to", "branch");
   * ```
   *
   * This is not a memoized reference, and thus it will be recalculated every
   * time this function is called.
   *
   * @param {String} path Absolute path of branch
   */
  ensureBranchAtPath = <K extends any = any>(...path: string[]) =>
    (this.top.ensureBranch as (...path: string[]) => StateLake<K>)(...path);

  /**
   * Get branch at a given path relative to `this` branch.
   * Returns `undefined` if the branch does not already exist.
   *
   * This is not a memoized reference, and thus it will be recalculated every
   * time this function is called.
   *
   * @param {String} path Relative path of branch
   */
  getBranch: Overload<T, 'getBranch'> = (...path: string[]) =>
    StateLake.getBranch(this, path);

  /**
   * Get branch at a given path relative to the `top` branch.
   * The branch will be created if it does not already exist.
   *
   * Note that the type of this branch can not be automatically inferred.
   * If you know the type of the branch, you can specify it like this:
   * ```typescript
   * // This will return an object of type StateLake<MyType> | undefined
   * branch.getBranchAtPath<MyType>("path", "to", "branch");
   * ```
   *
   * This is not a memoized reference, and thus it will be recalculated every
   * time this function is called.
   *
   * @param {String} path Absolute path of branch
   */
  getBranchAtPath = <K extends any = any>(...path: string[]) =>
    (this.top.getBranch as (...path: string[]) => StateLake<K> | undefined)(
      ...path
    );

  /**
   * Set state.
   *
   * Returns a function for updating the state at the given path.
   * This function can be called directly, and will be typesafe.
   *
   * @param {String} path Relative path of branch
   *
   * @example
   * // Set state directly
   * store.setState("car")({
   *   brand: "Ferrari",
   *   year: 1962
   * });
   *
   * // ..or like so:
   * const setState = store.setState("car");
   * setState({
   *   brand: "Ferrari",
   *   year: 1962
   * });
   */
  setState: Overload<T, 'setState'> = (...path: string[]) =>
    StateLake.ensureBranch(this, path).updateState;

  /**
   * `useBranch` provides a memoized reference to a specific branch of the state tree, identified by the given path.
   * This reference will automatically update if the specified path changes, ensuring that the component always interacts
   * with the correct piece of state. This method is ideal for components that need to interact with a specific part of the state
   * tree without causing unnecessary re-renders for changes in unrelated parts of the state.
   *
   * @param {...String} path - A sequence of keys (variadic parameters) representing the path to the desired branch in the state tree.
   *
   * @returns {StateLake} - A memoized `StateLake` instance corresponding to the branch at the specified path.
   *
   * @example
   * ```typescript
   * function UserProfileComponent() {
   *   const userProfileBranch = store.useBranch('user', 'profile');
   *   // Now you can use userProfileBranch to get or set the user's profile state.
   * }
   * ```
   */
  useBranch: Overload<T, 'useBranch'> = (...path: string[]) =>
    useMemo(() => StateLake.ensureBranch(this, path), [this.id, ...path]);

  /**
   * `store.useState` works similarly to React's `useState` hook but is tailored for use with StateLake. It allows components to
   * connect to a shared piece of state, enabling multiple components to react to changes in this state simultaneously.
   * This hook ensures that any update to the state will automatically trigger a re-render of all connected components,
   * keeping the UI in sync with the application's state.
   *
   * @param {...String} path - A sequence of keys (variadic parameters) representing the path to the part of the state to connect to.
   *
   * @returns {[any, Function]} - Returns a stateful value and a function to update it. The stateful value is the current state
   * at the specified path, and the function can be used to update this part of the state.
   *
   * @example
   * ```typescript
   * function CounterComponent() {
   *   const [count, setCount] = store.useState('counter');
   *   return (
   *     <div>
   *       <p>{count}</p>
   *       <button onClick={() => setCount(count + 1)}>Increment</button>
   *     </div>
   *   );
   * }
   * ```
   */
  useState: Overload<T, 'useState'> = (...path: string[]) =>
    StateLake.useStateHandler(
      this.useBranch(...(path as EmptyPath)) as StateLake<any>
    );

  /**
   * `use` is a shorthand method that returns only the stateful value from `useState`, omitting the setter function.
   * It's useful for components that only need to read the state without modifying it, reducing boilerplate when
   * accessing state values. This method is meant for enhancing readability and keeping component code concise.
   *
   * @param {...String} path - A sequence of keys (variadic parameters) representing the path to the part of the state to read.
   *
   * @returns {any} - The current state at the specified path.
   *
   * @example
   * ```typescript
   * function DisplayNameComponent() {
   *   const name = store.use('user', 'name');
   *   return <p>Name: {name}</p>;
   * }
   * ```
   */
  use: Overload<T, 'use'> = (...path: string[]) =>
    this.useState(...(path as EmptyPath))[0] as any;

  /**
   * `useEffect` creates a side effect that will run when the state at the specified path changes. This hook is
   * designed to integrate StateLake's reactive state changes with React's effect pattern, allowing developers to
   * perform side effects in response to state updates. It is especially useful for handling asynchronous operations,
   * subscriptions, or any actions that should occur in response to state changes.
   *
   * @param {...String} path - A sequence of keys (variadic parameters) representing the path to the part of the state to monitor for changes.
   *
   * @returns {Function} - Returns a function that accepts a callback. This callback should contain the effect logic and optionally return a cleanup function.
   * The effect logic will be executed whenever the specified part of the state changes.
   */
  useEffect: Overload<T, 'useEffect'> = (...path: string[]) => {
    // Current state
    const [state, setState] = this.useState(...(path as EmptyPath));

    // Return callback to create effect
    return (
      effect: (state: any, setState: SetState<any>) => void | (() => void)
    ) => {
      useEffect(() => effect(state, setState), [state]);
    };
  };

  /**
   * `useKeys` is a hook that returns the keys of the current state object at the specified path, along with the state itself and a setter function.
   * This hook is particularly useful for scenarios where you need to dynamically access the keys of a part of your state, for instance, when rendering
   * lists or managing dynamic forms. The keys are returned in an array and are memoized to prevent unnecessary re-renders. The state and setter function
   * are provided for convenience, allowing easy access and modification of the state at the same path.
   *
   * @param {...String} path - A sequence of keys (variadic parameters) representing the path to the part of the state whose keys you want to access.
   */
  useKeys: Overload<T, 'useKeys'> = (...path: string[]) => {
    // Current state
    const [state, setState] = this.useState(...(path as EmptyPath));

    // Return memoized keys
    return useMemo(
      () => [state ? Object.keys(state) : [], state, setState],
      [state, setState]
    ) as ReturnOutputs<any>['useKeys'];
  };

  /**
   * Efficiently maps all sub-branches of a specified branch (or the entire state if no path is specified),
   * and passes the corresponding branch information to the given component. This method is particularly
   * useful for rendering lists or sets of components that correspond to items in your state, allowing for
   * dynamic and reactive UI updates based on the state structure.
   *
   * **NB!** Should be used with "Record"-states. For example `Record<string, MyState>` or `Record<string, { name: string; age: string }>`
   *
   * ```typescript
   * // Render a list of people in the store
   * function PeopleList() {
   *   const peopleBranch = store.useBranch('people');
   *   return <peopleBranch.Map Component={PersonItem} />;
   * }
   *
   * // Render a single person
   * function PersonItem({ branch }: { branch: StateLake<Person> }) {
   *   const name = branch.use('name');
   *   const [age, setAge] = branch.useState('age');
   *   return (
   *     <div>
   *       <p>Name: {name}</p>
   *       <p>Age: {age}</p>
   *       <button onClick={() => setAge(previousState => previousState + 1)}>
   *         Increment age
   *       </button>
   *     </div>
   *   );
   * }
   *
   * // Creating a new StateLake instance with an initial state
   * const store = new StateLake<{
   *   people: { [personUid: string]: Person }; // Same as `Record<string, Person>`
   * }>({
   *   people: {
   *     personOne: { name: 'John Doe', age: 30 },
   *     personTwo: { name: 'Jane Doe', age: 30 }
   *   }
   * });
   *
   * interface Person {
   *   name: string;
   *   age: number;
   * }
   * ```
   */
  Map = <
    K extends Path extends keyof T ? T[Path] : T,
    Props extends Partial<MapProps<K>>,
    Path extends keyof T | undefined = undefined
  >({
    path,
    ...rest
  }: {
    path?: Path;
    Component: React.ComponentType<MapProps<K> & Props>;
    keys?: string[];
  } & Omit<Props, keyof MapProps>) => {
    // Get parent branch (will default to this branch if path is undefined)
    const parent = this.useBranch(path as any);

    // Render
    return <StateLake.MapBranch parent={parent} {...(rest as any)} />;
  };
}

export default StateLake;
