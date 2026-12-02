
/**
 * Client
**/

import * as runtime from '@prisma/client/runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model Product
 * 
 */
export type Product = $Result.DefaultSelection<Prisma.$ProductPayload>
/**
 * Model Plan
 * 
 */
export type Plan = $Result.DefaultSelection<Prisma.$PlanPayload>
/**
 * Model StockKey
 * 
 */
export type StockKey = $Result.DefaultSelection<Prisma.$StockKeyPayload>
/**
 * Model Order
 * 
 */
export type Order = $Result.DefaultSelection<Prisma.$OrderPayload>
/**
 * Model LicenseKey
 * 
 */
export type LicenseKey = $Result.DefaultSelection<Prisma.$LicenseKeyPayload>
/**
 * Model WalletTx
 * 
 */
export type WalletTx = $Result.DefaultSelection<Prisma.$WalletTxPayload>
/**
 * Model Tutorial
 * 
 */
export type Tutorial = $Result.DefaultSelection<Prisma.$TutorialPayload>
/**
 * Model TopBuyer
 * 
 */
export type TopBuyer = $Result.DefaultSelection<Prisma.$TopBuyerPayload>
/**
 * Model Setting
 * 
 */
export type Setting = $Result.DefaultSelection<Prisma.$SettingPayload>
/**
 * Model KeyReset
 * 
 */
export type KeyReset = $Result.DefaultSelection<Prisma.$KeyResetPayload>
/**
 * Model PaymentIntent
 * 
 */
export type PaymentIntent = $Result.DefaultSelection<Prisma.$PaymentIntentPayload>
/**
 * Model Coupon
 * 
 */
export type Coupon = $Result.DefaultSelection<Prisma.$CouponPayload>
/**
 * Model BannedEmail
 * 
 */
export type BannedEmail = $Result.DefaultSelection<Prisma.$BannedEmailPayload>
/**
 * Model TempMailBackup
 * 
 */
export type TempMailBackup = $Result.DefaultSelection<Prisma.$TempMailBackupPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.product`: Exposes CRUD operations for the **Product** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Products
    * const products = await prisma.product.findMany()
    * ```
    */
  get product(): Prisma.ProductDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.plan`: Exposes CRUD operations for the **Plan** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Plans
    * const plans = await prisma.plan.findMany()
    * ```
    */
  get plan(): Prisma.PlanDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.stockKey`: Exposes CRUD operations for the **StockKey** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more StockKeys
    * const stockKeys = await prisma.stockKey.findMany()
    * ```
    */
  get stockKey(): Prisma.StockKeyDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.order`: Exposes CRUD operations for the **Order** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Orders
    * const orders = await prisma.order.findMany()
    * ```
    */
  get order(): Prisma.OrderDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.licenseKey`: Exposes CRUD operations for the **LicenseKey** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more LicenseKeys
    * const licenseKeys = await prisma.licenseKey.findMany()
    * ```
    */
  get licenseKey(): Prisma.LicenseKeyDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.walletTx`: Exposes CRUD operations for the **WalletTx** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WalletTxes
    * const walletTxes = await prisma.walletTx.findMany()
    * ```
    */
  get walletTx(): Prisma.WalletTxDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.tutorial`: Exposes CRUD operations for the **Tutorial** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Tutorials
    * const tutorials = await prisma.tutorial.findMany()
    * ```
    */
  get tutorial(): Prisma.TutorialDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.topBuyer`: Exposes CRUD operations for the **TopBuyer** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TopBuyers
    * const topBuyers = await prisma.topBuyer.findMany()
    * ```
    */
  get topBuyer(): Prisma.TopBuyerDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.setting`: Exposes CRUD operations for the **Setting** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Settings
    * const settings = await prisma.setting.findMany()
    * ```
    */
  get setting(): Prisma.SettingDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.keyReset`: Exposes CRUD operations for the **KeyReset** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more KeyResets
    * const keyResets = await prisma.keyReset.findMany()
    * ```
    */
  get keyReset(): Prisma.KeyResetDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.paymentIntent`: Exposes CRUD operations for the **PaymentIntent** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PaymentIntents
    * const paymentIntents = await prisma.paymentIntent.findMany()
    * ```
    */
  get paymentIntent(): Prisma.PaymentIntentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.coupon`: Exposes CRUD operations for the **Coupon** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Coupons
    * const coupons = await prisma.coupon.findMany()
    * ```
    */
  get coupon(): Prisma.CouponDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.bannedEmail`: Exposes CRUD operations for the **BannedEmail** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more BannedEmails
    * const bannedEmails = await prisma.bannedEmail.findMany()
    * ```
    */
  get bannedEmail(): Prisma.BannedEmailDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.tempMailBackup`: Exposes CRUD operations for the **TempMailBackup** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TempMailBackups
    * const tempMailBackups = await prisma.tempMailBackup.findMany()
    * ```
    */
  get tempMailBackup(): Prisma.TempMailBackupDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.3
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    Product: 'Product',
    Plan: 'Plan',
    StockKey: 'StockKey',
    Order: 'Order',
    LicenseKey: 'LicenseKey',
    WalletTx: 'WalletTx',
    Tutorial: 'Tutorial',
    TopBuyer: 'TopBuyer',
    Setting: 'Setting',
    KeyReset: 'KeyReset',
    PaymentIntent: 'PaymentIntent',
    Coupon: 'Coupon',
    BannedEmail: 'BannedEmail',
    TempMailBackup: 'TempMailBackup'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "product" | "plan" | "stockKey" | "order" | "licenseKey" | "walletTx" | "tutorial" | "topBuyer" | "setting" | "keyReset" | "paymentIntent" | "coupon" | "bannedEmail" | "tempMailBackup"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      Product: {
        payload: Prisma.$ProductPayload<ExtArgs>
        fields: Prisma.ProductFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProductFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProductFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          findFirst: {
            args: Prisma.ProductFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProductFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          findMany: {
            args: Prisma.ProductFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>[]
          }
          create: {
            args: Prisma.ProductCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          createMany: {
            args: Prisma.ProductCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProductCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>[]
          }
          delete: {
            args: Prisma.ProductDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          update: {
            args: Prisma.ProductUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          deleteMany: {
            args: Prisma.ProductDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProductUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProductUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>[]
          }
          upsert: {
            args: Prisma.ProductUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          aggregate: {
            args: Prisma.ProductAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProduct>
          }
          groupBy: {
            args: Prisma.ProductGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProductGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProductCountArgs<ExtArgs>
            result: $Utils.Optional<ProductCountAggregateOutputType> | number
          }
        }
      }
      Plan: {
        payload: Prisma.$PlanPayload<ExtArgs>
        fields: Prisma.PlanFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PlanFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PlanFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanPayload>
          }
          findFirst: {
            args: Prisma.PlanFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PlanFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanPayload>
          }
          findMany: {
            args: Prisma.PlanFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanPayload>[]
          }
          create: {
            args: Prisma.PlanCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanPayload>
          }
          createMany: {
            args: Prisma.PlanCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PlanCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanPayload>[]
          }
          delete: {
            args: Prisma.PlanDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanPayload>
          }
          update: {
            args: Prisma.PlanUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanPayload>
          }
          deleteMany: {
            args: Prisma.PlanDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PlanUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PlanUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanPayload>[]
          }
          upsert: {
            args: Prisma.PlanUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanPayload>
          }
          aggregate: {
            args: Prisma.PlanAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePlan>
          }
          groupBy: {
            args: Prisma.PlanGroupByArgs<ExtArgs>
            result: $Utils.Optional<PlanGroupByOutputType>[]
          }
          count: {
            args: Prisma.PlanCountArgs<ExtArgs>
            result: $Utils.Optional<PlanCountAggregateOutputType> | number
          }
        }
      }
      StockKey: {
        payload: Prisma.$StockKeyPayload<ExtArgs>
        fields: Prisma.StockKeyFieldRefs
        operations: {
          findUnique: {
            args: Prisma.StockKeyFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StockKeyPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.StockKeyFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StockKeyPayload>
          }
          findFirst: {
            args: Prisma.StockKeyFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StockKeyPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.StockKeyFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StockKeyPayload>
          }
          findMany: {
            args: Prisma.StockKeyFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StockKeyPayload>[]
          }
          create: {
            args: Prisma.StockKeyCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StockKeyPayload>
          }
          createMany: {
            args: Prisma.StockKeyCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.StockKeyCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StockKeyPayload>[]
          }
          delete: {
            args: Prisma.StockKeyDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StockKeyPayload>
          }
          update: {
            args: Prisma.StockKeyUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StockKeyPayload>
          }
          deleteMany: {
            args: Prisma.StockKeyDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.StockKeyUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.StockKeyUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StockKeyPayload>[]
          }
          upsert: {
            args: Prisma.StockKeyUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StockKeyPayload>
          }
          aggregate: {
            args: Prisma.StockKeyAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateStockKey>
          }
          groupBy: {
            args: Prisma.StockKeyGroupByArgs<ExtArgs>
            result: $Utils.Optional<StockKeyGroupByOutputType>[]
          }
          count: {
            args: Prisma.StockKeyCountArgs<ExtArgs>
            result: $Utils.Optional<StockKeyCountAggregateOutputType> | number
          }
        }
      }
      Order: {
        payload: Prisma.$OrderPayload<ExtArgs>
        fields: Prisma.OrderFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OrderFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OrderFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          findFirst: {
            args: Prisma.OrderFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OrderFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          findMany: {
            args: Prisma.OrderFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>[]
          }
          create: {
            args: Prisma.OrderCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          createMany: {
            args: Prisma.OrderCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OrderCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>[]
          }
          delete: {
            args: Prisma.OrderDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          update: {
            args: Prisma.OrderUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          deleteMany: {
            args: Prisma.OrderDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OrderUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.OrderUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>[]
          }
          upsert: {
            args: Prisma.OrderUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          aggregate: {
            args: Prisma.OrderAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOrder>
          }
          groupBy: {
            args: Prisma.OrderGroupByArgs<ExtArgs>
            result: $Utils.Optional<OrderGroupByOutputType>[]
          }
          count: {
            args: Prisma.OrderCountArgs<ExtArgs>
            result: $Utils.Optional<OrderCountAggregateOutputType> | number
          }
        }
      }
      LicenseKey: {
        payload: Prisma.$LicenseKeyPayload<ExtArgs>
        fields: Prisma.LicenseKeyFieldRefs
        operations: {
          findUnique: {
            args: Prisma.LicenseKeyFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LicenseKeyPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.LicenseKeyFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LicenseKeyPayload>
          }
          findFirst: {
            args: Prisma.LicenseKeyFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LicenseKeyPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.LicenseKeyFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LicenseKeyPayload>
          }
          findMany: {
            args: Prisma.LicenseKeyFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LicenseKeyPayload>[]
          }
          create: {
            args: Prisma.LicenseKeyCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LicenseKeyPayload>
          }
          createMany: {
            args: Prisma.LicenseKeyCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.LicenseKeyCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LicenseKeyPayload>[]
          }
          delete: {
            args: Prisma.LicenseKeyDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LicenseKeyPayload>
          }
          update: {
            args: Prisma.LicenseKeyUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LicenseKeyPayload>
          }
          deleteMany: {
            args: Prisma.LicenseKeyDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.LicenseKeyUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.LicenseKeyUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LicenseKeyPayload>[]
          }
          upsert: {
            args: Prisma.LicenseKeyUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LicenseKeyPayload>
          }
          aggregate: {
            args: Prisma.LicenseKeyAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLicenseKey>
          }
          groupBy: {
            args: Prisma.LicenseKeyGroupByArgs<ExtArgs>
            result: $Utils.Optional<LicenseKeyGroupByOutputType>[]
          }
          count: {
            args: Prisma.LicenseKeyCountArgs<ExtArgs>
            result: $Utils.Optional<LicenseKeyCountAggregateOutputType> | number
          }
        }
      }
      WalletTx: {
        payload: Prisma.$WalletTxPayload<ExtArgs>
        fields: Prisma.WalletTxFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WalletTxFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WalletTxPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WalletTxFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WalletTxPayload>
          }
          findFirst: {
            args: Prisma.WalletTxFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WalletTxPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WalletTxFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WalletTxPayload>
          }
          findMany: {
            args: Prisma.WalletTxFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WalletTxPayload>[]
          }
          create: {
            args: Prisma.WalletTxCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WalletTxPayload>
          }
          createMany: {
            args: Prisma.WalletTxCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WalletTxCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WalletTxPayload>[]
          }
          delete: {
            args: Prisma.WalletTxDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WalletTxPayload>
          }
          update: {
            args: Prisma.WalletTxUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WalletTxPayload>
          }
          deleteMany: {
            args: Prisma.WalletTxDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WalletTxUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WalletTxUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WalletTxPayload>[]
          }
          upsert: {
            args: Prisma.WalletTxUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WalletTxPayload>
          }
          aggregate: {
            args: Prisma.WalletTxAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWalletTx>
          }
          groupBy: {
            args: Prisma.WalletTxGroupByArgs<ExtArgs>
            result: $Utils.Optional<WalletTxGroupByOutputType>[]
          }
          count: {
            args: Prisma.WalletTxCountArgs<ExtArgs>
            result: $Utils.Optional<WalletTxCountAggregateOutputType> | number
          }
        }
      }
      Tutorial: {
        payload: Prisma.$TutorialPayload<ExtArgs>
        fields: Prisma.TutorialFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TutorialFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TutorialPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TutorialFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TutorialPayload>
          }
          findFirst: {
            args: Prisma.TutorialFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TutorialPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TutorialFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TutorialPayload>
          }
          findMany: {
            args: Prisma.TutorialFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TutorialPayload>[]
          }
          create: {
            args: Prisma.TutorialCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TutorialPayload>
          }
          createMany: {
            args: Prisma.TutorialCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TutorialCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TutorialPayload>[]
          }
          delete: {
            args: Prisma.TutorialDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TutorialPayload>
          }
          update: {
            args: Prisma.TutorialUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TutorialPayload>
          }
          deleteMany: {
            args: Prisma.TutorialDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TutorialUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TutorialUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TutorialPayload>[]
          }
          upsert: {
            args: Prisma.TutorialUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TutorialPayload>
          }
          aggregate: {
            args: Prisma.TutorialAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTutorial>
          }
          groupBy: {
            args: Prisma.TutorialGroupByArgs<ExtArgs>
            result: $Utils.Optional<TutorialGroupByOutputType>[]
          }
          count: {
            args: Prisma.TutorialCountArgs<ExtArgs>
            result: $Utils.Optional<TutorialCountAggregateOutputType> | number
          }
        }
      }
      TopBuyer: {
        payload: Prisma.$TopBuyerPayload<ExtArgs>
        fields: Prisma.TopBuyerFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TopBuyerFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TopBuyerPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TopBuyerFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TopBuyerPayload>
          }
          findFirst: {
            args: Prisma.TopBuyerFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TopBuyerPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TopBuyerFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TopBuyerPayload>
          }
          findMany: {
            args: Prisma.TopBuyerFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TopBuyerPayload>[]
          }
          create: {
            args: Prisma.TopBuyerCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TopBuyerPayload>
          }
          createMany: {
            args: Prisma.TopBuyerCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TopBuyerCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TopBuyerPayload>[]
          }
          delete: {
            args: Prisma.TopBuyerDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TopBuyerPayload>
          }
          update: {
            args: Prisma.TopBuyerUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TopBuyerPayload>
          }
          deleteMany: {
            args: Prisma.TopBuyerDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TopBuyerUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TopBuyerUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TopBuyerPayload>[]
          }
          upsert: {
            args: Prisma.TopBuyerUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TopBuyerPayload>
          }
          aggregate: {
            args: Prisma.TopBuyerAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTopBuyer>
          }
          groupBy: {
            args: Prisma.TopBuyerGroupByArgs<ExtArgs>
            result: $Utils.Optional<TopBuyerGroupByOutputType>[]
          }
          count: {
            args: Prisma.TopBuyerCountArgs<ExtArgs>
            result: $Utils.Optional<TopBuyerCountAggregateOutputType> | number
          }
        }
      }
      Setting: {
        payload: Prisma.$SettingPayload<ExtArgs>
        fields: Prisma.SettingFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SettingFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SettingPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SettingFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SettingPayload>
          }
          findFirst: {
            args: Prisma.SettingFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SettingPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SettingFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SettingPayload>
          }
          findMany: {
            args: Prisma.SettingFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SettingPayload>[]
          }
          create: {
            args: Prisma.SettingCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SettingPayload>
          }
          createMany: {
            args: Prisma.SettingCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SettingCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SettingPayload>[]
          }
          delete: {
            args: Prisma.SettingDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SettingPayload>
          }
          update: {
            args: Prisma.SettingUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SettingPayload>
          }
          deleteMany: {
            args: Prisma.SettingDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SettingUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SettingUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SettingPayload>[]
          }
          upsert: {
            args: Prisma.SettingUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SettingPayload>
          }
          aggregate: {
            args: Prisma.SettingAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSetting>
          }
          groupBy: {
            args: Prisma.SettingGroupByArgs<ExtArgs>
            result: $Utils.Optional<SettingGroupByOutputType>[]
          }
          count: {
            args: Prisma.SettingCountArgs<ExtArgs>
            result: $Utils.Optional<SettingCountAggregateOutputType> | number
          }
        }
      }
      KeyReset: {
        payload: Prisma.$KeyResetPayload<ExtArgs>
        fields: Prisma.KeyResetFieldRefs
        operations: {
          findUnique: {
            args: Prisma.KeyResetFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KeyResetPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.KeyResetFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KeyResetPayload>
          }
          findFirst: {
            args: Prisma.KeyResetFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KeyResetPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.KeyResetFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KeyResetPayload>
          }
          findMany: {
            args: Prisma.KeyResetFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KeyResetPayload>[]
          }
          create: {
            args: Prisma.KeyResetCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KeyResetPayload>
          }
          createMany: {
            args: Prisma.KeyResetCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.KeyResetCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KeyResetPayload>[]
          }
          delete: {
            args: Prisma.KeyResetDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KeyResetPayload>
          }
          update: {
            args: Prisma.KeyResetUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KeyResetPayload>
          }
          deleteMany: {
            args: Prisma.KeyResetDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.KeyResetUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.KeyResetUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KeyResetPayload>[]
          }
          upsert: {
            args: Prisma.KeyResetUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KeyResetPayload>
          }
          aggregate: {
            args: Prisma.KeyResetAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateKeyReset>
          }
          groupBy: {
            args: Prisma.KeyResetGroupByArgs<ExtArgs>
            result: $Utils.Optional<KeyResetGroupByOutputType>[]
          }
          count: {
            args: Prisma.KeyResetCountArgs<ExtArgs>
            result: $Utils.Optional<KeyResetCountAggregateOutputType> | number
          }
        }
      }
      PaymentIntent: {
        payload: Prisma.$PaymentIntentPayload<ExtArgs>
        fields: Prisma.PaymentIntentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PaymentIntentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentIntentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PaymentIntentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentIntentPayload>
          }
          findFirst: {
            args: Prisma.PaymentIntentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentIntentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PaymentIntentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentIntentPayload>
          }
          findMany: {
            args: Prisma.PaymentIntentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentIntentPayload>[]
          }
          create: {
            args: Prisma.PaymentIntentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentIntentPayload>
          }
          createMany: {
            args: Prisma.PaymentIntentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PaymentIntentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentIntentPayload>[]
          }
          delete: {
            args: Prisma.PaymentIntentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentIntentPayload>
          }
          update: {
            args: Prisma.PaymentIntentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentIntentPayload>
          }
          deleteMany: {
            args: Prisma.PaymentIntentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PaymentIntentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PaymentIntentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentIntentPayload>[]
          }
          upsert: {
            args: Prisma.PaymentIntentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentIntentPayload>
          }
          aggregate: {
            args: Prisma.PaymentIntentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePaymentIntent>
          }
          groupBy: {
            args: Prisma.PaymentIntentGroupByArgs<ExtArgs>
            result: $Utils.Optional<PaymentIntentGroupByOutputType>[]
          }
          count: {
            args: Prisma.PaymentIntentCountArgs<ExtArgs>
            result: $Utils.Optional<PaymentIntentCountAggregateOutputType> | number
          }
        }
      }
      Coupon: {
        payload: Prisma.$CouponPayload<ExtArgs>
        fields: Prisma.CouponFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CouponFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CouponPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CouponFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CouponPayload>
          }
          findFirst: {
            args: Prisma.CouponFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CouponPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CouponFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CouponPayload>
          }
          findMany: {
            args: Prisma.CouponFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CouponPayload>[]
          }
          create: {
            args: Prisma.CouponCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CouponPayload>
          }
          createMany: {
            args: Prisma.CouponCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CouponCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CouponPayload>[]
          }
          delete: {
            args: Prisma.CouponDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CouponPayload>
          }
          update: {
            args: Prisma.CouponUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CouponPayload>
          }
          deleteMany: {
            args: Prisma.CouponDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CouponUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CouponUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CouponPayload>[]
          }
          upsert: {
            args: Prisma.CouponUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CouponPayload>
          }
          aggregate: {
            args: Prisma.CouponAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCoupon>
          }
          groupBy: {
            args: Prisma.CouponGroupByArgs<ExtArgs>
            result: $Utils.Optional<CouponGroupByOutputType>[]
          }
          count: {
            args: Prisma.CouponCountArgs<ExtArgs>
            result: $Utils.Optional<CouponCountAggregateOutputType> | number
          }
        }
      }
      BannedEmail: {
        payload: Prisma.$BannedEmailPayload<ExtArgs>
        fields: Prisma.BannedEmailFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BannedEmailFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BannedEmailPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BannedEmailFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BannedEmailPayload>
          }
          findFirst: {
            args: Prisma.BannedEmailFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BannedEmailPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BannedEmailFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BannedEmailPayload>
          }
          findMany: {
            args: Prisma.BannedEmailFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BannedEmailPayload>[]
          }
          create: {
            args: Prisma.BannedEmailCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BannedEmailPayload>
          }
          createMany: {
            args: Prisma.BannedEmailCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BannedEmailCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BannedEmailPayload>[]
          }
          delete: {
            args: Prisma.BannedEmailDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BannedEmailPayload>
          }
          update: {
            args: Prisma.BannedEmailUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BannedEmailPayload>
          }
          deleteMany: {
            args: Prisma.BannedEmailDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BannedEmailUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.BannedEmailUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BannedEmailPayload>[]
          }
          upsert: {
            args: Prisma.BannedEmailUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BannedEmailPayload>
          }
          aggregate: {
            args: Prisma.BannedEmailAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBannedEmail>
          }
          groupBy: {
            args: Prisma.BannedEmailGroupByArgs<ExtArgs>
            result: $Utils.Optional<BannedEmailGroupByOutputType>[]
          }
          count: {
            args: Prisma.BannedEmailCountArgs<ExtArgs>
            result: $Utils.Optional<BannedEmailCountAggregateOutputType> | number
          }
        }
      }
      TempMailBackup: {
        payload: Prisma.$TempMailBackupPayload<ExtArgs>
        fields: Prisma.TempMailBackupFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TempMailBackupFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TempMailBackupPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TempMailBackupFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TempMailBackupPayload>
          }
          findFirst: {
            args: Prisma.TempMailBackupFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TempMailBackupPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TempMailBackupFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TempMailBackupPayload>
          }
          findMany: {
            args: Prisma.TempMailBackupFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TempMailBackupPayload>[]
          }
          create: {
            args: Prisma.TempMailBackupCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TempMailBackupPayload>
          }
          createMany: {
            args: Prisma.TempMailBackupCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TempMailBackupCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TempMailBackupPayload>[]
          }
          delete: {
            args: Prisma.TempMailBackupDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TempMailBackupPayload>
          }
          update: {
            args: Prisma.TempMailBackupUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TempMailBackupPayload>
          }
          deleteMany: {
            args: Prisma.TempMailBackupDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TempMailBackupUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TempMailBackupUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TempMailBackupPayload>[]
          }
          upsert: {
            args: Prisma.TempMailBackupUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TempMailBackupPayload>
          }
          aggregate: {
            args: Prisma.TempMailBackupAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTempMailBackup>
          }
          groupBy: {
            args: Prisma.TempMailBackupGroupByArgs<ExtArgs>
            result: $Utils.Optional<TempMailBackupGroupByOutputType>[]
          }
          count: {
            args: Prisma.TempMailBackupCountArgs<ExtArgs>
            result: $Utils.Optional<TempMailBackupCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    product?: ProductOmit
    plan?: PlanOmit
    stockKey?: StockKeyOmit
    order?: OrderOmit
    licenseKey?: LicenseKeyOmit
    walletTx?: WalletTxOmit
    tutorial?: TutorialOmit
    topBuyer?: TopBuyerOmit
    setting?: SettingOmit
    keyReset?: KeyResetOmit
    paymentIntent?: PaymentIntentOmit
    coupon?: CouponOmit
    bannedEmail?: BannedEmailOmit
    tempMailBackup?: TempMailBackupOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    orders: number
    licenseKeys: number
    walletTxs: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    orders?: boolean | UserCountOutputTypeCountOrdersArgs
    licenseKeys?: boolean | UserCountOutputTypeCountLicenseKeysArgs
    walletTxs?: boolean | UserCountOutputTypeCountWalletTxsArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrderWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountLicenseKeysArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LicenseKeyWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountWalletTxsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WalletTxWhereInput
  }


  /**
   * Count Type ProductCountOutputType
   */

  export type ProductCountOutputType = {
    plans: number
  }

  export type ProductCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    plans?: boolean | ProductCountOutputTypeCountPlansArgs
  }

  // Custom InputTypes
  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductCountOutputType
     */
    select?: ProductCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeCountPlansArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PlanWhereInput
  }


  /**
   * Count Type PlanCountOutputType
   */

  export type PlanCountOutputType = {
    stockKeys: number
    orders: number
  }

  export type PlanCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    stockKeys?: boolean | PlanCountOutputTypeCountStockKeysArgs
    orders?: boolean | PlanCountOutputTypeCountOrdersArgs
  }

  // Custom InputTypes
  /**
   * PlanCountOutputType without action
   */
  export type PlanCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanCountOutputType
     */
    select?: PlanCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PlanCountOutputType without action
   */
  export type PlanCountOutputTypeCountStockKeysArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: StockKeyWhereInput
  }

  /**
   * PlanCountOutputType without action
   */
  export type PlanCountOutputTypeCountOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrderWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserAvgAggregateOutputType = {
    id: number | null
    walletBalance: number | null
  }

  export type UserSumAggregateOutputType = {
    id: number | null
    walletBalance: number | null
  }

  export type UserMinAggregateOutputType = {
    id: number | null
    name: string | null
    email: string | null
    passwordHash: string | null
    googleId: string | null
    gender: string | null
    avatarUrl: string | null
    role: string | null
    walletBalance: number | null
    createdAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: number | null
    name: string | null
    email: string | null
    passwordHash: string | null
    googleId: string | null
    gender: string | null
    avatarUrl: string | null
    role: string | null
    walletBalance: number | null
    createdAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    name: number
    email: number
    passwordHash: number
    googleId: number
    gender: number
    avatarUrl: number
    role: number
    adminPerms: number
    walletBalance: number
    createdAt: number
    _all: number
  }


  export type UserAvgAggregateInputType = {
    id?: true
    walletBalance?: true
  }

  export type UserSumAggregateInputType = {
    id?: true
    walletBalance?: true
  }

  export type UserMinAggregateInputType = {
    id?: true
    name?: true
    email?: true
    passwordHash?: true
    googleId?: true
    gender?: true
    avatarUrl?: true
    role?: true
    walletBalance?: true
    createdAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    name?: true
    email?: true
    passwordHash?: true
    googleId?: true
    gender?: true
    avatarUrl?: true
    role?: true
    walletBalance?: true
    createdAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    name?: true
    email?: true
    passwordHash?: true
    googleId?: true
    gender?: true
    avatarUrl?: true
    role?: true
    adminPerms?: true
    walletBalance?: true
    createdAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _avg?: UserAvgAggregateInputType
    _sum?: UserSumAggregateInputType
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: number
    name: string
    email: string
    passwordHash: string | null
    googleId: string | null
    gender: string | null
    avatarUrl: string | null
    role: string
    adminPerms: string[]
    walletBalance: number
    createdAt: Date
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    passwordHash?: boolean
    googleId?: boolean
    gender?: boolean
    avatarUrl?: boolean
    role?: boolean
    adminPerms?: boolean
    walletBalance?: boolean
    createdAt?: boolean
    orders?: boolean | User$ordersArgs<ExtArgs>
    licenseKeys?: boolean | User$licenseKeysArgs<ExtArgs>
    walletTxs?: boolean | User$walletTxsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    passwordHash?: boolean
    googleId?: boolean
    gender?: boolean
    avatarUrl?: boolean
    role?: boolean
    adminPerms?: boolean
    walletBalance?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    passwordHash?: boolean
    googleId?: boolean
    gender?: boolean
    avatarUrl?: boolean
    role?: boolean
    adminPerms?: boolean
    walletBalance?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    name?: boolean
    email?: boolean
    passwordHash?: boolean
    googleId?: boolean
    gender?: boolean
    avatarUrl?: boolean
    role?: boolean
    adminPerms?: boolean
    walletBalance?: boolean
    createdAt?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "email" | "passwordHash" | "googleId" | "gender" | "avatarUrl" | "role" | "adminPerms" | "walletBalance" | "createdAt", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    orders?: boolean | User$ordersArgs<ExtArgs>
    licenseKeys?: boolean | User$licenseKeysArgs<ExtArgs>
    walletTxs?: boolean | User$walletTxsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      orders: Prisma.$OrderPayload<ExtArgs>[]
      licenseKeys: Prisma.$LicenseKeyPayload<ExtArgs>[]
      walletTxs: Prisma.$WalletTxPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      email: string
      passwordHash: string | null
      googleId: string | null
      gender: string | null
      avatarUrl: string | null
      role: string
      adminPerms: string[]
      walletBalance: number
      createdAt: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    orders<T extends User$ordersArgs<ExtArgs> = {}>(args?: Subset<T, User$ordersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    licenseKeys<T extends User$licenseKeysArgs<ExtArgs> = {}>(args?: Subset<T, User$licenseKeysArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LicenseKeyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    walletTxs<T extends User$walletTxsArgs<ExtArgs> = {}>(args?: Subset<T, User$walletTxsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WalletTxPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'Int'>
    readonly name: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly passwordHash: FieldRef<"User", 'String'>
    readonly googleId: FieldRef<"User", 'String'>
    readonly gender: FieldRef<"User", 'String'>
    readonly avatarUrl: FieldRef<"User", 'String'>
    readonly role: FieldRef<"User", 'String'>
    readonly adminPerms: FieldRef<"User", 'String[]'>
    readonly walletBalance: FieldRef<"User", 'Int'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.orders
   */
  export type User$ordersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    where?: OrderWhereInput
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    cursor?: OrderWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OrderScalarFieldEnum | OrderScalarFieldEnum[]
  }

  /**
   * User.licenseKeys
   */
  export type User$licenseKeysArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LicenseKey
     */
    select?: LicenseKeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the LicenseKey
     */
    omit?: LicenseKeyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LicenseKeyInclude<ExtArgs> | null
    where?: LicenseKeyWhereInput
    orderBy?: LicenseKeyOrderByWithRelationInput | LicenseKeyOrderByWithRelationInput[]
    cursor?: LicenseKeyWhereUniqueInput
    take?: number
    skip?: number
    distinct?: LicenseKeyScalarFieldEnum | LicenseKeyScalarFieldEnum[]
  }

  /**
   * User.walletTxs
   */
  export type User$walletTxsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletTx
     */
    select?: WalletTxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WalletTx
     */
    omit?: WalletTxOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletTxInclude<ExtArgs> | null
    where?: WalletTxWhereInput
    orderBy?: WalletTxOrderByWithRelationInput | WalletTxOrderByWithRelationInput[]
    cursor?: WalletTxWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WalletTxScalarFieldEnum | WalletTxScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model Product
   */

  export type AggregateProduct = {
    _count: ProductCountAggregateOutputType | null
    _avg: ProductAvgAggregateOutputType | null
    _sum: ProductSumAggregateOutputType | null
    _min: ProductMinAggregateOutputType | null
    _max: ProductMaxAggregateOutputType | null
  }

  export type ProductAvgAggregateOutputType = {
    id: number | null
    sort: number | null
  }

  export type ProductSumAggregateOutputType = {
    id: number | null
    sort: number | null
  }

  export type ProductMinAggregateOutputType = {
    id: number | null
    name: string | null
    category: string | null
    image: string | null
    badge: string | null
    sort: number | null
    active: boolean | null
    supportsReset: boolean | null
    videoUrl: string | null
    fileUrl: string | null
    setupVideoUrl: string | null
    apkFileUrl: string | null
  }

  export type ProductMaxAggregateOutputType = {
    id: number | null
    name: string | null
    category: string | null
    image: string | null
    badge: string | null
    sort: number | null
    active: boolean | null
    supportsReset: boolean | null
    videoUrl: string | null
    fileUrl: string | null
    setupVideoUrl: string | null
    apkFileUrl: string | null
  }

  export type ProductCountAggregateOutputType = {
    id: number
    name: number
    category: number
    image: number
    badge: number
    sort: number
    active: number
    supportsReset: number
    videoUrl: number
    fileUrl: number
    setupVideoUrl: number
    apkFileUrl: number
    _all: number
  }


  export type ProductAvgAggregateInputType = {
    id?: true
    sort?: true
  }

  export type ProductSumAggregateInputType = {
    id?: true
    sort?: true
  }

  export type ProductMinAggregateInputType = {
    id?: true
    name?: true
    category?: true
    image?: true
    badge?: true
    sort?: true
    active?: true
    supportsReset?: true
    videoUrl?: true
    fileUrl?: true
    setupVideoUrl?: true
    apkFileUrl?: true
  }

  export type ProductMaxAggregateInputType = {
    id?: true
    name?: true
    category?: true
    image?: true
    badge?: true
    sort?: true
    active?: true
    supportsReset?: true
    videoUrl?: true
    fileUrl?: true
    setupVideoUrl?: true
    apkFileUrl?: true
  }

  export type ProductCountAggregateInputType = {
    id?: true
    name?: true
    category?: true
    image?: true
    badge?: true
    sort?: true
    active?: true
    supportsReset?: true
    videoUrl?: true
    fileUrl?: true
    setupVideoUrl?: true
    apkFileUrl?: true
    _all?: true
  }

  export type ProductAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Product to aggregate.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Products
    **/
    _count?: true | ProductCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProductAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProductSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProductMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProductMaxAggregateInputType
  }

  export type GetProductAggregateType<T extends ProductAggregateArgs> = {
        [P in keyof T & keyof AggregateProduct]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProduct[P]>
      : GetScalarType<T[P], AggregateProduct[P]>
  }




  export type ProductGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductWhereInput
    orderBy?: ProductOrderByWithAggregationInput | ProductOrderByWithAggregationInput[]
    by: ProductScalarFieldEnum[] | ProductScalarFieldEnum
    having?: ProductScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProductCountAggregateInputType | true
    _avg?: ProductAvgAggregateInputType
    _sum?: ProductSumAggregateInputType
    _min?: ProductMinAggregateInputType
    _max?: ProductMaxAggregateInputType
  }

  export type ProductGroupByOutputType = {
    id: number
    name: string
    category: string
    image: string
    badge: string | null
    sort: number
    active: boolean
    supportsReset: boolean
    videoUrl: string | null
    fileUrl: string | null
    setupVideoUrl: string | null
    apkFileUrl: string | null
    _count: ProductCountAggregateOutputType | null
    _avg: ProductAvgAggregateOutputType | null
    _sum: ProductSumAggregateOutputType | null
    _min: ProductMinAggregateOutputType | null
    _max: ProductMaxAggregateOutputType | null
  }

  type GetProductGroupByPayload<T extends ProductGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProductGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProductGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProductGroupByOutputType[P]>
            : GetScalarType<T[P], ProductGroupByOutputType[P]>
        }
      >
    >


  export type ProductSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    category?: boolean
    image?: boolean
    badge?: boolean
    sort?: boolean
    active?: boolean
    supportsReset?: boolean
    videoUrl?: boolean
    fileUrl?: boolean
    setupVideoUrl?: boolean
    apkFileUrl?: boolean
    plans?: boolean | Product$plansArgs<ExtArgs>
    _count?: boolean | ProductCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["product"]>

  export type ProductSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    category?: boolean
    image?: boolean
    badge?: boolean
    sort?: boolean
    active?: boolean
    supportsReset?: boolean
    videoUrl?: boolean
    fileUrl?: boolean
    setupVideoUrl?: boolean
    apkFileUrl?: boolean
  }, ExtArgs["result"]["product"]>

  export type ProductSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    category?: boolean
    image?: boolean
    badge?: boolean
    sort?: boolean
    active?: boolean
    supportsReset?: boolean
    videoUrl?: boolean
    fileUrl?: boolean
    setupVideoUrl?: boolean
    apkFileUrl?: boolean
  }, ExtArgs["result"]["product"]>

  export type ProductSelectScalar = {
    id?: boolean
    name?: boolean
    category?: boolean
    image?: boolean
    badge?: boolean
    sort?: boolean
    active?: boolean
    supportsReset?: boolean
    videoUrl?: boolean
    fileUrl?: boolean
    setupVideoUrl?: boolean
    apkFileUrl?: boolean
  }

  export type ProductOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "category" | "image" | "badge" | "sort" | "active" | "supportsReset" | "videoUrl" | "fileUrl" | "setupVideoUrl" | "apkFileUrl", ExtArgs["result"]["product"]>
  export type ProductInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    plans?: boolean | Product$plansArgs<ExtArgs>
    _count?: boolean | ProductCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ProductIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type ProductIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ProductPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Product"
    objects: {
      plans: Prisma.$PlanPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      category: string
      image: string
      badge: string | null
      sort: number
      active: boolean
      supportsReset: boolean
      videoUrl: string | null
      fileUrl: string | null
      setupVideoUrl: string | null
      apkFileUrl: string | null
    }, ExtArgs["result"]["product"]>
    composites: {}
  }

  type ProductGetPayload<S extends boolean | null | undefined | ProductDefaultArgs> = $Result.GetResult<Prisma.$ProductPayload, S>

  type ProductCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProductFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProductCountAggregateInputType | true
    }

  export interface ProductDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Product'], meta: { name: 'Product' } }
    /**
     * Find zero or one Product that matches the filter.
     * @param {ProductFindUniqueArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProductFindUniqueArgs>(args: SelectSubset<T, ProductFindUniqueArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Product that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProductFindUniqueOrThrowArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProductFindUniqueOrThrowArgs>(args: SelectSubset<T, ProductFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Product that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductFindFirstArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProductFindFirstArgs>(args?: SelectSubset<T, ProductFindFirstArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Product that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductFindFirstOrThrowArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProductFindFirstOrThrowArgs>(args?: SelectSubset<T, ProductFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Products that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Products
     * const products = await prisma.product.findMany()
     * 
     * // Get first 10 Products
     * const products = await prisma.product.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const productWithIdOnly = await prisma.product.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProductFindManyArgs>(args?: SelectSubset<T, ProductFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Product.
     * @param {ProductCreateArgs} args - Arguments to create a Product.
     * @example
     * // Create one Product
     * const Product = await prisma.product.create({
     *   data: {
     *     // ... data to create a Product
     *   }
     * })
     * 
     */
    create<T extends ProductCreateArgs>(args: SelectSubset<T, ProductCreateArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Products.
     * @param {ProductCreateManyArgs} args - Arguments to create many Products.
     * @example
     * // Create many Products
     * const product = await prisma.product.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProductCreateManyArgs>(args?: SelectSubset<T, ProductCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Products and returns the data saved in the database.
     * @param {ProductCreateManyAndReturnArgs} args - Arguments to create many Products.
     * @example
     * // Create many Products
     * const product = await prisma.product.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Products and only return the `id`
     * const productWithIdOnly = await prisma.product.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProductCreateManyAndReturnArgs>(args?: SelectSubset<T, ProductCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Product.
     * @param {ProductDeleteArgs} args - Arguments to delete one Product.
     * @example
     * // Delete one Product
     * const Product = await prisma.product.delete({
     *   where: {
     *     // ... filter to delete one Product
     *   }
     * })
     * 
     */
    delete<T extends ProductDeleteArgs>(args: SelectSubset<T, ProductDeleteArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Product.
     * @param {ProductUpdateArgs} args - Arguments to update one Product.
     * @example
     * // Update one Product
     * const product = await prisma.product.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProductUpdateArgs>(args: SelectSubset<T, ProductUpdateArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Products.
     * @param {ProductDeleteManyArgs} args - Arguments to filter Products to delete.
     * @example
     * // Delete a few Products
     * const { count } = await prisma.product.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProductDeleteManyArgs>(args?: SelectSubset<T, ProductDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Products.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Products
     * const product = await prisma.product.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProductUpdateManyArgs>(args: SelectSubset<T, ProductUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Products and returns the data updated in the database.
     * @param {ProductUpdateManyAndReturnArgs} args - Arguments to update many Products.
     * @example
     * // Update many Products
     * const product = await prisma.product.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Products and only return the `id`
     * const productWithIdOnly = await prisma.product.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProductUpdateManyAndReturnArgs>(args: SelectSubset<T, ProductUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Product.
     * @param {ProductUpsertArgs} args - Arguments to update or create a Product.
     * @example
     * // Update or create a Product
     * const product = await prisma.product.upsert({
     *   create: {
     *     // ... data to create a Product
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Product we want to update
     *   }
     * })
     */
    upsert<T extends ProductUpsertArgs>(args: SelectSubset<T, ProductUpsertArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Products.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductCountArgs} args - Arguments to filter Products to count.
     * @example
     * // Count the number of Products
     * const count = await prisma.product.count({
     *   where: {
     *     // ... the filter for the Products we want to count
     *   }
     * })
    **/
    count<T extends ProductCountArgs>(
      args?: Subset<T, ProductCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProductCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Product.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProductAggregateArgs>(args: Subset<T, ProductAggregateArgs>): Prisma.PrismaPromise<GetProductAggregateType<T>>

    /**
     * Group by Product.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProductGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProductGroupByArgs['orderBy'] }
        : { orderBy?: ProductGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProductGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProductGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Product model
   */
  readonly fields: ProductFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Product.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProductClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    plans<T extends Product$plansArgs<ExtArgs> = {}>(args?: Subset<T, Product$plansArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Product model
   */
  interface ProductFieldRefs {
    readonly id: FieldRef<"Product", 'Int'>
    readonly name: FieldRef<"Product", 'String'>
    readonly category: FieldRef<"Product", 'String'>
    readonly image: FieldRef<"Product", 'String'>
    readonly badge: FieldRef<"Product", 'String'>
    readonly sort: FieldRef<"Product", 'Int'>
    readonly active: FieldRef<"Product", 'Boolean'>
    readonly supportsReset: FieldRef<"Product", 'Boolean'>
    readonly videoUrl: FieldRef<"Product", 'String'>
    readonly fileUrl: FieldRef<"Product", 'String'>
    readonly setupVideoUrl: FieldRef<"Product", 'String'>
    readonly apkFileUrl: FieldRef<"Product", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Product findUnique
   */
  export type ProductFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product findUniqueOrThrow
   */
  export type ProductFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product findFirst
   */
  export type ProductFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Products.
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Products.
     */
    distinct?: ProductScalarFieldEnum | ProductScalarFieldEnum[]
  }

  /**
   * Product findFirstOrThrow
   */
  export type ProductFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Products.
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Products.
     */
    distinct?: ProductScalarFieldEnum | ProductScalarFieldEnum[]
  }

  /**
   * Product findMany
   */
  export type ProductFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Products to fetch.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Products.
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    distinct?: ProductScalarFieldEnum | ProductScalarFieldEnum[]
  }

  /**
   * Product create
   */
  export type ProductCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * The data needed to create a Product.
     */
    data: XOR<ProductCreateInput, ProductUncheckedCreateInput>
  }

  /**
   * Product createMany
   */
  export type ProductCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Products.
     */
    data: ProductCreateManyInput | ProductCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Product createManyAndReturn
   */
  export type ProductCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * The data used to create many Products.
     */
    data: ProductCreateManyInput | ProductCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Product update
   */
  export type ProductUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * The data needed to update a Product.
     */
    data: XOR<ProductUpdateInput, ProductUncheckedUpdateInput>
    /**
     * Choose, which Product to update.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product updateMany
   */
  export type ProductUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Products.
     */
    data: XOR<ProductUpdateManyMutationInput, ProductUncheckedUpdateManyInput>
    /**
     * Filter which Products to update
     */
    where?: ProductWhereInput
    /**
     * Limit how many Products to update.
     */
    limit?: number
  }

  /**
   * Product updateManyAndReturn
   */
  export type ProductUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * The data used to update Products.
     */
    data: XOR<ProductUpdateManyMutationInput, ProductUncheckedUpdateManyInput>
    /**
     * Filter which Products to update
     */
    where?: ProductWhereInput
    /**
     * Limit how many Products to update.
     */
    limit?: number
  }

  /**
   * Product upsert
   */
  export type ProductUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * The filter to search for the Product to update in case it exists.
     */
    where: ProductWhereUniqueInput
    /**
     * In case the Product found by the `where` argument doesn't exist, create a new Product with this data.
     */
    create: XOR<ProductCreateInput, ProductUncheckedCreateInput>
    /**
     * In case the Product was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProductUpdateInput, ProductUncheckedUpdateInput>
  }

  /**
   * Product delete
   */
  export type ProductDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter which Product to delete.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product deleteMany
   */
  export type ProductDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Products to delete
     */
    where?: ProductWhereInput
    /**
     * Limit how many Products to delete.
     */
    limit?: number
  }

  /**
   * Product.plans
   */
  export type Product$plansArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanInclude<ExtArgs> | null
    where?: PlanWhereInput
    orderBy?: PlanOrderByWithRelationInput | PlanOrderByWithRelationInput[]
    cursor?: PlanWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PlanScalarFieldEnum | PlanScalarFieldEnum[]
  }

  /**
   * Product without action
   */
  export type ProductDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
  }


  /**
   * Model Plan
   */

  export type AggregatePlan = {
    _count: PlanCountAggregateOutputType | null
    _avg: PlanAvgAggregateOutputType | null
    _sum: PlanSumAggregateOutputType | null
    _min: PlanMinAggregateOutputType | null
    _max: PlanMaxAggregateOutputType | null
  }

  export type PlanAvgAggregateOutputType = {
    id: number | null
    productId: number | null
    price: number | null
    sort: number | null
  }

  export type PlanSumAggregateOutputType = {
    id: number | null
    productId: number | null
    price: number | null
    sort: number | null
  }

  export type PlanMinAggregateOutputType = {
    id: number | null
    productId: number | null
    label: string | null
    price: number | null
    available: boolean | null
    delivery: string | null
    pspProductId: string | null
    pspProductId2: string | null
    pspProductId3: string | null
    pspProductId4: string | null
    pspProductId5: string | null
    sort: number | null
  }

  export type PlanMaxAggregateOutputType = {
    id: number | null
    productId: number | null
    label: string | null
    price: number | null
    available: boolean | null
    delivery: string | null
    pspProductId: string | null
    pspProductId2: string | null
    pspProductId3: string | null
    pspProductId4: string | null
    pspProductId5: string | null
    sort: number | null
  }

  export type PlanCountAggregateOutputType = {
    id: number
    productId: number
    label: number
    price: number
    available: number
    delivery: number
    pspProductId: number
    pspProductId2: number
    pspProductId3: number
    pspProductId4: number
    pspProductId5: number
    sort: number
    _all: number
  }


  export type PlanAvgAggregateInputType = {
    id?: true
    productId?: true
    price?: true
    sort?: true
  }

  export type PlanSumAggregateInputType = {
    id?: true
    productId?: true
    price?: true
    sort?: true
  }

  export type PlanMinAggregateInputType = {
    id?: true
    productId?: true
    label?: true
    price?: true
    available?: true
    delivery?: true
    pspProductId?: true
    pspProductId2?: true
    pspProductId3?: true
    pspProductId4?: true
    pspProductId5?: true
    sort?: true
  }

  export type PlanMaxAggregateInputType = {
    id?: true
    productId?: true
    label?: true
    price?: true
    available?: true
    delivery?: true
    pspProductId?: true
    pspProductId2?: true
    pspProductId3?: true
    pspProductId4?: true
    pspProductId5?: true
    sort?: true
  }

  export type PlanCountAggregateInputType = {
    id?: true
    productId?: true
    label?: true
    price?: true
    available?: true
    delivery?: true
    pspProductId?: true
    pspProductId2?: true
    pspProductId3?: true
    pspProductId4?: true
    pspProductId5?: true
    sort?: true
    _all?: true
  }

  export type PlanAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Plan to aggregate.
     */
    where?: PlanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Plans to fetch.
     */
    orderBy?: PlanOrderByWithRelationInput | PlanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PlanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Plans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Plans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Plans
    **/
    _count?: true | PlanCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PlanAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PlanSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PlanMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PlanMaxAggregateInputType
  }

  export type GetPlanAggregateType<T extends PlanAggregateArgs> = {
        [P in keyof T & keyof AggregatePlan]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePlan[P]>
      : GetScalarType<T[P], AggregatePlan[P]>
  }




  export type PlanGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PlanWhereInput
    orderBy?: PlanOrderByWithAggregationInput | PlanOrderByWithAggregationInput[]
    by: PlanScalarFieldEnum[] | PlanScalarFieldEnum
    having?: PlanScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PlanCountAggregateInputType | true
    _avg?: PlanAvgAggregateInputType
    _sum?: PlanSumAggregateInputType
    _min?: PlanMinAggregateInputType
    _max?: PlanMaxAggregateInputType
  }

  export type PlanGroupByOutputType = {
    id: number
    productId: number
    label: string
    price: number
    available: boolean
    delivery: string
    pspProductId: string | null
    pspProductId2: string | null
    pspProductId3: string | null
    pspProductId4: string | null
    pspProductId5: string | null
    sort: number
    _count: PlanCountAggregateOutputType | null
    _avg: PlanAvgAggregateOutputType | null
    _sum: PlanSumAggregateOutputType | null
    _min: PlanMinAggregateOutputType | null
    _max: PlanMaxAggregateOutputType | null
  }

  type GetPlanGroupByPayload<T extends PlanGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PlanGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PlanGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PlanGroupByOutputType[P]>
            : GetScalarType<T[P], PlanGroupByOutputType[P]>
        }
      >
    >


  export type PlanSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productId?: boolean
    label?: boolean
    price?: boolean
    available?: boolean
    delivery?: boolean
    pspProductId?: boolean
    pspProductId2?: boolean
    pspProductId3?: boolean
    pspProductId4?: boolean
    pspProductId5?: boolean
    sort?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
    stockKeys?: boolean | Plan$stockKeysArgs<ExtArgs>
    orders?: boolean | Plan$ordersArgs<ExtArgs>
    _count?: boolean | PlanCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["plan"]>

  export type PlanSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productId?: boolean
    label?: boolean
    price?: boolean
    available?: boolean
    delivery?: boolean
    pspProductId?: boolean
    pspProductId2?: boolean
    pspProductId3?: boolean
    pspProductId4?: boolean
    pspProductId5?: boolean
    sort?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["plan"]>

  export type PlanSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productId?: boolean
    label?: boolean
    price?: boolean
    available?: boolean
    delivery?: boolean
    pspProductId?: boolean
    pspProductId2?: boolean
    pspProductId3?: boolean
    pspProductId4?: boolean
    pspProductId5?: boolean
    sort?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["plan"]>

  export type PlanSelectScalar = {
    id?: boolean
    productId?: boolean
    label?: boolean
    price?: boolean
    available?: boolean
    delivery?: boolean
    pspProductId?: boolean
    pspProductId2?: boolean
    pspProductId3?: boolean
    pspProductId4?: boolean
    pspProductId5?: boolean
    sort?: boolean
  }

  export type PlanOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "productId" | "label" | "price" | "available" | "delivery" | "pspProductId" | "pspProductId2" | "pspProductId3" | "pspProductId4" | "pspProductId5" | "sort", ExtArgs["result"]["plan"]>
  export type PlanInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
    stockKeys?: boolean | Plan$stockKeysArgs<ExtArgs>
    orders?: boolean | Plan$ordersArgs<ExtArgs>
    _count?: boolean | PlanCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PlanIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }
  export type PlanIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }

  export type $PlanPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Plan"
    objects: {
      product: Prisma.$ProductPayload<ExtArgs>
      stockKeys: Prisma.$StockKeyPayload<ExtArgs>[]
      orders: Prisma.$OrderPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      productId: number
      label: string
      price: number
      available: boolean
      delivery: string
      pspProductId: string | null
      pspProductId2: string | null
      pspProductId3: string | null
      pspProductId4: string | null
      pspProductId5: string | null
      sort: number
    }, ExtArgs["result"]["plan"]>
    composites: {}
  }

  type PlanGetPayload<S extends boolean | null | undefined | PlanDefaultArgs> = $Result.GetResult<Prisma.$PlanPayload, S>

  type PlanCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PlanFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PlanCountAggregateInputType | true
    }

  export interface PlanDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Plan'], meta: { name: 'Plan' } }
    /**
     * Find zero or one Plan that matches the filter.
     * @param {PlanFindUniqueArgs} args - Arguments to find a Plan
     * @example
     * // Get one Plan
     * const plan = await prisma.plan.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PlanFindUniqueArgs>(args: SelectSubset<T, PlanFindUniqueArgs<ExtArgs>>): Prisma__PlanClient<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Plan that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PlanFindUniqueOrThrowArgs} args - Arguments to find a Plan
     * @example
     * // Get one Plan
     * const plan = await prisma.plan.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PlanFindUniqueOrThrowArgs>(args: SelectSubset<T, PlanFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PlanClient<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Plan that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanFindFirstArgs} args - Arguments to find a Plan
     * @example
     * // Get one Plan
     * const plan = await prisma.plan.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PlanFindFirstArgs>(args?: SelectSubset<T, PlanFindFirstArgs<ExtArgs>>): Prisma__PlanClient<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Plan that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanFindFirstOrThrowArgs} args - Arguments to find a Plan
     * @example
     * // Get one Plan
     * const plan = await prisma.plan.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PlanFindFirstOrThrowArgs>(args?: SelectSubset<T, PlanFindFirstOrThrowArgs<ExtArgs>>): Prisma__PlanClient<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Plans that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Plans
     * const plans = await prisma.plan.findMany()
     * 
     * // Get first 10 Plans
     * const plans = await prisma.plan.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const planWithIdOnly = await prisma.plan.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PlanFindManyArgs>(args?: SelectSubset<T, PlanFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Plan.
     * @param {PlanCreateArgs} args - Arguments to create a Plan.
     * @example
     * // Create one Plan
     * const Plan = await prisma.plan.create({
     *   data: {
     *     // ... data to create a Plan
     *   }
     * })
     * 
     */
    create<T extends PlanCreateArgs>(args: SelectSubset<T, PlanCreateArgs<ExtArgs>>): Prisma__PlanClient<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Plans.
     * @param {PlanCreateManyArgs} args - Arguments to create many Plans.
     * @example
     * // Create many Plans
     * const plan = await prisma.plan.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PlanCreateManyArgs>(args?: SelectSubset<T, PlanCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Plans and returns the data saved in the database.
     * @param {PlanCreateManyAndReturnArgs} args - Arguments to create many Plans.
     * @example
     * // Create many Plans
     * const plan = await prisma.plan.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Plans and only return the `id`
     * const planWithIdOnly = await prisma.plan.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PlanCreateManyAndReturnArgs>(args?: SelectSubset<T, PlanCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Plan.
     * @param {PlanDeleteArgs} args - Arguments to delete one Plan.
     * @example
     * // Delete one Plan
     * const Plan = await prisma.plan.delete({
     *   where: {
     *     // ... filter to delete one Plan
     *   }
     * })
     * 
     */
    delete<T extends PlanDeleteArgs>(args: SelectSubset<T, PlanDeleteArgs<ExtArgs>>): Prisma__PlanClient<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Plan.
     * @param {PlanUpdateArgs} args - Arguments to update one Plan.
     * @example
     * // Update one Plan
     * const plan = await prisma.plan.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PlanUpdateArgs>(args: SelectSubset<T, PlanUpdateArgs<ExtArgs>>): Prisma__PlanClient<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Plans.
     * @param {PlanDeleteManyArgs} args - Arguments to filter Plans to delete.
     * @example
     * // Delete a few Plans
     * const { count } = await prisma.plan.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PlanDeleteManyArgs>(args?: SelectSubset<T, PlanDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Plans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Plans
     * const plan = await prisma.plan.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PlanUpdateManyArgs>(args: SelectSubset<T, PlanUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Plans and returns the data updated in the database.
     * @param {PlanUpdateManyAndReturnArgs} args - Arguments to update many Plans.
     * @example
     * // Update many Plans
     * const plan = await prisma.plan.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Plans and only return the `id`
     * const planWithIdOnly = await prisma.plan.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PlanUpdateManyAndReturnArgs>(args: SelectSubset<T, PlanUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Plan.
     * @param {PlanUpsertArgs} args - Arguments to update or create a Plan.
     * @example
     * // Update or create a Plan
     * const plan = await prisma.plan.upsert({
     *   create: {
     *     // ... data to create a Plan
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Plan we want to update
     *   }
     * })
     */
    upsert<T extends PlanUpsertArgs>(args: SelectSubset<T, PlanUpsertArgs<ExtArgs>>): Prisma__PlanClient<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Plans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanCountArgs} args - Arguments to filter Plans to count.
     * @example
     * // Count the number of Plans
     * const count = await prisma.plan.count({
     *   where: {
     *     // ... the filter for the Plans we want to count
     *   }
     * })
    **/
    count<T extends PlanCountArgs>(
      args?: Subset<T, PlanCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PlanCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Plan.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PlanAggregateArgs>(args: Subset<T, PlanAggregateArgs>): Prisma.PrismaPromise<GetPlanAggregateType<T>>

    /**
     * Group by Plan.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PlanGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PlanGroupByArgs['orderBy'] }
        : { orderBy?: PlanGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PlanGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPlanGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Plan model
   */
  readonly fields: PlanFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Plan.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PlanClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    product<T extends ProductDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductDefaultArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    stockKeys<T extends Plan$stockKeysArgs<ExtArgs> = {}>(args?: Subset<T, Plan$stockKeysArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StockKeyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    orders<T extends Plan$ordersArgs<ExtArgs> = {}>(args?: Subset<T, Plan$ordersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Plan model
   */
  interface PlanFieldRefs {
    readonly id: FieldRef<"Plan", 'Int'>
    readonly productId: FieldRef<"Plan", 'Int'>
    readonly label: FieldRef<"Plan", 'String'>
    readonly price: FieldRef<"Plan", 'Int'>
    readonly available: FieldRef<"Plan", 'Boolean'>
    readonly delivery: FieldRef<"Plan", 'String'>
    readonly pspProductId: FieldRef<"Plan", 'String'>
    readonly pspProductId2: FieldRef<"Plan", 'String'>
    readonly pspProductId3: FieldRef<"Plan", 'String'>
    readonly pspProductId4: FieldRef<"Plan", 'String'>
    readonly pspProductId5: FieldRef<"Plan", 'String'>
    readonly sort: FieldRef<"Plan", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Plan findUnique
   */
  export type PlanFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanInclude<ExtArgs> | null
    /**
     * Filter, which Plan to fetch.
     */
    where: PlanWhereUniqueInput
  }

  /**
   * Plan findUniqueOrThrow
   */
  export type PlanFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanInclude<ExtArgs> | null
    /**
     * Filter, which Plan to fetch.
     */
    where: PlanWhereUniqueInput
  }

  /**
   * Plan findFirst
   */
  export type PlanFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanInclude<ExtArgs> | null
    /**
     * Filter, which Plan to fetch.
     */
    where?: PlanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Plans to fetch.
     */
    orderBy?: PlanOrderByWithRelationInput | PlanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Plans.
     */
    cursor?: PlanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Plans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Plans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Plans.
     */
    distinct?: PlanScalarFieldEnum | PlanScalarFieldEnum[]
  }

  /**
   * Plan findFirstOrThrow
   */
  export type PlanFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanInclude<ExtArgs> | null
    /**
     * Filter, which Plan to fetch.
     */
    where?: PlanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Plans to fetch.
     */
    orderBy?: PlanOrderByWithRelationInput | PlanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Plans.
     */
    cursor?: PlanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Plans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Plans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Plans.
     */
    distinct?: PlanScalarFieldEnum | PlanScalarFieldEnum[]
  }

  /**
   * Plan findMany
   */
  export type PlanFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanInclude<ExtArgs> | null
    /**
     * Filter, which Plans to fetch.
     */
    where?: PlanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Plans to fetch.
     */
    orderBy?: PlanOrderByWithRelationInput | PlanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Plans.
     */
    cursor?: PlanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Plans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Plans.
     */
    skip?: number
    distinct?: PlanScalarFieldEnum | PlanScalarFieldEnum[]
  }

  /**
   * Plan create
   */
  export type PlanCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanInclude<ExtArgs> | null
    /**
     * The data needed to create a Plan.
     */
    data: XOR<PlanCreateInput, PlanUncheckedCreateInput>
  }

  /**
   * Plan createMany
   */
  export type PlanCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Plans.
     */
    data: PlanCreateManyInput | PlanCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Plan createManyAndReturn
   */
  export type PlanCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * The data used to create many Plans.
     */
    data: PlanCreateManyInput | PlanCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Plan update
   */
  export type PlanUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanInclude<ExtArgs> | null
    /**
     * The data needed to update a Plan.
     */
    data: XOR<PlanUpdateInput, PlanUncheckedUpdateInput>
    /**
     * Choose, which Plan to update.
     */
    where: PlanWhereUniqueInput
  }

  /**
   * Plan updateMany
   */
  export type PlanUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Plans.
     */
    data: XOR<PlanUpdateManyMutationInput, PlanUncheckedUpdateManyInput>
    /**
     * Filter which Plans to update
     */
    where?: PlanWhereInput
    /**
     * Limit how many Plans to update.
     */
    limit?: number
  }

  /**
   * Plan updateManyAndReturn
   */
  export type PlanUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * The data used to update Plans.
     */
    data: XOR<PlanUpdateManyMutationInput, PlanUncheckedUpdateManyInput>
    /**
     * Filter which Plans to update
     */
    where?: PlanWhereInput
    /**
     * Limit how many Plans to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Plan upsert
   */
  export type PlanUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanInclude<ExtArgs> | null
    /**
     * The filter to search for the Plan to update in case it exists.
     */
    where: PlanWhereUniqueInput
    /**
     * In case the Plan found by the `where` argument doesn't exist, create a new Plan with this data.
     */
    create: XOR<PlanCreateInput, PlanUncheckedCreateInput>
    /**
     * In case the Plan was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PlanUpdateInput, PlanUncheckedUpdateInput>
  }

  /**
   * Plan delete
   */
  export type PlanDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanInclude<ExtArgs> | null
    /**
     * Filter which Plan to delete.
     */
    where: PlanWhereUniqueInput
  }

  /**
   * Plan deleteMany
   */
  export type PlanDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Plans to delete
     */
    where?: PlanWhereInput
    /**
     * Limit how many Plans to delete.
     */
    limit?: number
  }

  /**
   * Plan.stockKeys
   */
  export type Plan$stockKeysArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockKey
     */
    select?: StockKeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the StockKey
     */
    omit?: StockKeyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockKeyInclude<ExtArgs> | null
    where?: StockKeyWhereInput
    orderBy?: StockKeyOrderByWithRelationInput | StockKeyOrderByWithRelationInput[]
    cursor?: StockKeyWhereUniqueInput
    take?: number
    skip?: number
    distinct?: StockKeyScalarFieldEnum | StockKeyScalarFieldEnum[]
  }

  /**
   * Plan.orders
   */
  export type Plan$ordersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    where?: OrderWhereInput
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    cursor?: OrderWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OrderScalarFieldEnum | OrderScalarFieldEnum[]
  }

  /**
   * Plan without action
   */
  export type PlanDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanInclude<ExtArgs> | null
  }


  /**
   * Model StockKey
   */

  export type AggregateStockKey = {
    _count: StockKeyCountAggregateOutputType | null
    _avg: StockKeyAvgAggregateOutputType | null
    _sum: StockKeySumAggregateOutputType | null
    _min: StockKeyMinAggregateOutputType | null
    _max: StockKeyMaxAggregateOutputType | null
  }

  export type StockKeyAvgAggregateOutputType = {
    id: number | null
    planId: number | null
    orderId: number | null
  }

  export type StockKeySumAggregateOutputType = {
    id: number | null
    planId: number | null
    orderId: number | null
  }

  export type StockKeyMinAggregateOutputType = {
    id: number | null
    planId: number | null
    value: string | null
    status: string | null
    orderId: number | null
    createdAt: Date | null
  }

  export type StockKeyMaxAggregateOutputType = {
    id: number | null
    planId: number | null
    value: string | null
    status: string | null
    orderId: number | null
    createdAt: Date | null
  }

  export type StockKeyCountAggregateOutputType = {
    id: number
    planId: number
    value: number
    status: number
    orderId: number
    createdAt: number
    _all: number
  }


  export type StockKeyAvgAggregateInputType = {
    id?: true
    planId?: true
    orderId?: true
  }

  export type StockKeySumAggregateInputType = {
    id?: true
    planId?: true
    orderId?: true
  }

  export type StockKeyMinAggregateInputType = {
    id?: true
    planId?: true
    value?: true
    status?: true
    orderId?: true
    createdAt?: true
  }

  export type StockKeyMaxAggregateInputType = {
    id?: true
    planId?: true
    value?: true
    status?: true
    orderId?: true
    createdAt?: true
  }

  export type StockKeyCountAggregateInputType = {
    id?: true
    planId?: true
    value?: true
    status?: true
    orderId?: true
    createdAt?: true
    _all?: true
  }

  export type StockKeyAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which StockKey to aggregate.
     */
    where?: StockKeyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StockKeys to fetch.
     */
    orderBy?: StockKeyOrderByWithRelationInput | StockKeyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: StockKeyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StockKeys from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StockKeys.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned StockKeys
    **/
    _count?: true | StockKeyCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: StockKeyAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: StockKeySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: StockKeyMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: StockKeyMaxAggregateInputType
  }

  export type GetStockKeyAggregateType<T extends StockKeyAggregateArgs> = {
        [P in keyof T & keyof AggregateStockKey]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateStockKey[P]>
      : GetScalarType<T[P], AggregateStockKey[P]>
  }




  export type StockKeyGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: StockKeyWhereInput
    orderBy?: StockKeyOrderByWithAggregationInput | StockKeyOrderByWithAggregationInput[]
    by: StockKeyScalarFieldEnum[] | StockKeyScalarFieldEnum
    having?: StockKeyScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: StockKeyCountAggregateInputType | true
    _avg?: StockKeyAvgAggregateInputType
    _sum?: StockKeySumAggregateInputType
    _min?: StockKeyMinAggregateInputType
    _max?: StockKeyMaxAggregateInputType
  }

  export type StockKeyGroupByOutputType = {
    id: number
    planId: number
    value: string
    status: string
    orderId: number | null
    createdAt: Date
    _count: StockKeyCountAggregateOutputType | null
    _avg: StockKeyAvgAggregateOutputType | null
    _sum: StockKeySumAggregateOutputType | null
    _min: StockKeyMinAggregateOutputType | null
    _max: StockKeyMaxAggregateOutputType | null
  }

  type GetStockKeyGroupByPayload<T extends StockKeyGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<StockKeyGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof StockKeyGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], StockKeyGroupByOutputType[P]>
            : GetScalarType<T[P], StockKeyGroupByOutputType[P]>
        }
      >
    >


  export type StockKeySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    planId?: boolean
    value?: boolean
    status?: boolean
    orderId?: boolean
    createdAt?: boolean
    plan?: boolean | PlanDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["stockKey"]>

  export type StockKeySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    planId?: boolean
    value?: boolean
    status?: boolean
    orderId?: boolean
    createdAt?: boolean
    plan?: boolean | PlanDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["stockKey"]>

  export type StockKeySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    planId?: boolean
    value?: boolean
    status?: boolean
    orderId?: boolean
    createdAt?: boolean
    plan?: boolean | PlanDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["stockKey"]>

  export type StockKeySelectScalar = {
    id?: boolean
    planId?: boolean
    value?: boolean
    status?: boolean
    orderId?: boolean
    createdAt?: boolean
  }

  export type StockKeyOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "planId" | "value" | "status" | "orderId" | "createdAt", ExtArgs["result"]["stockKey"]>
  export type StockKeyInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    plan?: boolean | PlanDefaultArgs<ExtArgs>
  }
  export type StockKeyIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    plan?: boolean | PlanDefaultArgs<ExtArgs>
  }
  export type StockKeyIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    plan?: boolean | PlanDefaultArgs<ExtArgs>
  }

  export type $StockKeyPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "StockKey"
    objects: {
      plan: Prisma.$PlanPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      planId: number
      value: string
      status: string
      orderId: number | null
      createdAt: Date
    }, ExtArgs["result"]["stockKey"]>
    composites: {}
  }

  type StockKeyGetPayload<S extends boolean | null | undefined | StockKeyDefaultArgs> = $Result.GetResult<Prisma.$StockKeyPayload, S>

  type StockKeyCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<StockKeyFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: StockKeyCountAggregateInputType | true
    }

  export interface StockKeyDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['StockKey'], meta: { name: 'StockKey' } }
    /**
     * Find zero or one StockKey that matches the filter.
     * @param {StockKeyFindUniqueArgs} args - Arguments to find a StockKey
     * @example
     * // Get one StockKey
     * const stockKey = await prisma.stockKey.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends StockKeyFindUniqueArgs>(args: SelectSubset<T, StockKeyFindUniqueArgs<ExtArgs>>): Prisma__StockKeyClient<$Result.GetResult<Prisma.$StockKeyPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one StockKey that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {StockKeyFindUniqueOrThrowArgs} args - Arguments to find a StockKey
     * @example
     * // Get one StockKey
     * const stockKey = await prisma.stockKey.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends StockKeyFindUniqueOrThrowArgs>(args: SelectSubset<T, StockKeyFindUniqueOrThrowArgs<ExtArgs>>): Prisma__StockKeyClient<$Result.GetResult<Prisma.$StockKeyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first StockKey that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StockKeyFindFirstArgs} args - Arguments to find a StockKey
     * @example
     * // Get one StockKey
     * const stockKey = await prisma.stockKey.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends StockKeyFindFirstArgs>(args?: SelectSubset<T, StockKeyFindFirstArgs<ExtArgs>>): Prisma__StockKeyClient<$Result.GetResult<Prisma.$StockKeyPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first StockKey that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StockKeyFindFirstOrThrowArgs} args - Arguments to find a StockKey
     * @example
     * // Get one StockKey
     * const stockKey = await prisma.stockKey.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends StockKeyFindFirstOrThrowArgs>(args?: SelectSubset<T, StockKeyFindFirstOrThrowArgs<ExtArgs>>): Prisma__StockKeyClient<$Result.GetResult<Prisma.$StockKeyPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more StockKeys that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StockKeyFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all StockKeys
     * const stockKeys = await prisma.stockKey.findMany()
     * 
     * // Get first 10 StockKeys
     * const stockKeys = await prisma.stockKey.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const stockKeyWithIdOnly = await prisma.stockKey.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends StockKeyFindManyArgs>(args?: SelectSubset<T, StockKeyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StockKeyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a StockKey.
     * @param {StockKeyCreateArgs} args - Arguments to create a StockKey.
     * @example
     * // Create one StockKey
     * const StockKey = await prisma.stockKey.create({
     *   data: {
     *     // ... data to create a StockKey
     *   }
     * })
     * 
     */
    create<T extends StockKeyCreateArgs>(args: SelectSubset<T, StockKeyCreateArgs<ExtArgs>>): Prisma__StockKeyClient<$Result.GetResult<Prisma.$StockKeyPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many StockKeys.
     * @param {StockKeyCreateManyArgs} args - Arguments to create many StockKeys.
     * @example
     * // Create many StockKeys
     * const stockKey = await prisma.stockKey.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends StockKeyCreateManyArgs>(args?: SelectSubset<T, StockKeyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many StockKeys and returns the data saved in the database.
     * @param {StockKeyCreateManyAndReturnArgs} args - Arguments to create many StockKeys.
     * @example
     * // Create many StockKeys
     * const stockKey = await prisma.stockKey.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many StockKeys and only return the `id`
     * const stockKeyWithIdOnly = await prisma.stockKey.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends StockKeyCreateManyAndReturnArgs>(args?: SelectSubset<T, StockKeyCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StockKeyPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a StockKey.
     * @param {StockKeyDeleteArgs} args - Arguments to delete one StockKey.
     * @example
     * // Delete one StockKey
     * const StockKey = await prisma.stockKey.delete({
     *   where: {
     *     // ... filter to delete one StockKey
     *   }
     * })
     * 
     */
    delete<T extends StockKeyDeleteArgs>(args: SelectSubset<T, StockKeyDeleteArgs<ExtArgs>>): Prisma__StockKeyClient<$Result.GetResult<Prisma.$StockKeyPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one StockKey.
     * @param {StockKeyUpdateArgs} args - Arguments to update one StockKey.
     * @example
     * // Update one StockKey
     * const stockKey = await prisma.stockKey.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends StockKeyUpdateArgs>(args: SelectSubset<T, StockKeyUpdateArgs<ExtArgs>>): Prisma__StockKeyClient<$Result.GetResult<Prisma.$StockKeyPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more StockKeys.
     * @param {StockKeyDeleteManyArgs} args - Arguments to filter StockKeys to delete.
     * @example
     * // Delete a few StockKeys
     * const { count } = await prisma.stockKey.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends StockKeyDeleteManyArgs>(args?: SelectSubset<T, StockKeyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more StockKeys.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StockKeyUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many StockKeys
     * const stockKey = await prisma.stockKey.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends StockKeyUpdateManyArgs>(args: SelectSubset<T, StockKeyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more StockKeys and returns the data updated in the database.
     * @param {StockKeyUpdateManyAndReturnArgs} args - Arguments to update many StockKeys.
     * @example
     * // Update many StockKeys
     * const stockKey = await prisma.stockKey.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more StockKeys and only return the `id`
     * const stockKeyWithIdOnly = await prisma.stockKey.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends StockKeyUpdateManyAndReturnArgs>(args: SelectSubset<T, StockKeyUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StockKeyPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one StockKey.
     * @param {StockKeyUpsertArgs} args - Arguments to update or create a StockKey.
     * @example
     * // Update or create a StockKey
     * const stockKey = await prisma.stockKey.upsert({
     *   create: {
     *     // ... data to create a StockKey
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the StockKey we want to update
     *   }
     * })
     */
    upsert<T extends StockKeyUpsertArgs>(args: SelectSubset<T, StockKeyUpsertArgs<ExtArgs>>): Prisma__StockKeyClient<$Result.GetResult<Prisma.$StockKeyPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of StockKeys.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StockKeyCountArgs} args - Arguments to filter StockKeys to count.
     * @example
     * // Count the number of StockKeys
     * const count = await prisma.stockKey.count({
     *   where: {
     *     // ... the filter for the StockKeys we want to count
     *   }
     * })
    **/
    count<T extends StockKeyCountArgs>(
      args?: Subset<T, StockKeyCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], StockKeyCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a StockKey.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StockKeyAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends StockKeyAggregateArgs>(args: Subset<T, StockKeyAggregateArgs>): Prisma.PrismaPromise<GetStockKeyAggregateType<T>>

    /**
     * Group by StockKey.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StockKeyGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends StockKeyGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: StockKeyGroupByArgs['orderBy'] }
        : { orderBy?: StockKeyGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, StockKeyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStockKeyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the StockKey model
   */
  readonly fields: StockKeyFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for StockKey.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__StockKeyClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    plan<T extends PlanDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PlanDefaultArgs<ExtArgs>>): Prisma__PlanClient<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the StockKey model
   */
  interface StockKeyFieldRefs {
    readonly id: FieldRef<"StockKey", 'Int'>
    readonly planId: FieldRef<"StockKey", 'Int'>
    readonly value: FieldRef<"StockKey", 'String'>
    readonly status: FieldRef<"StockKey", 'String'>
    readonly orderId: FieldRef<"StockKey", 'Int'>
    readonly createdAt: FieldRef<"StockKey", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * StockKey findUnique
   */
  export type StockKeyFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockKey
     */
    select?: StockKeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the StockKey
     */
    omit?: StockKeyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockKeyInclude<ExtArgs> | null
    /**
     * Filter, which StockKey to fetch.
     */
    where: StockKeyWhereUniqueInput
  }

  /**
   * StockKey findUniqueOrThrow
   */
  export type StockKeyFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockKey
     */
    select?: StockKeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the StockKey
     */
    omit?: StockKeyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockKeyInclude<ExtArgs> | null
    /**
     * Filter, which StockKey to fetch.
     */
    where: StockKeyWhereUniqueInput
  }

  /**
   * StockKey findFirst
   */
  export type StockKeyFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockKey
     */
    select?: StockKeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the StockKey
     */
    omit?: StockKeyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockKeyInclude<ExtArgs> | null
    /**
     * Filter, which StockKey to fetch.
     */
    where?: StockKeyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StockKeys to fetch.
     */
    orderBy?: StockKeyOrderByWithRelationInput | StockKeyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for StockKeys.
     */
    cursor?: StockKeyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StockKeys from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StockKeys.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of StockKeys.
     */
    distinct?: StockKeyScalarFieldEnum | StockKeyScalarFieldEnum[]
  }

  /**
   * StockKey findFirstOrThrow
   */
  export type StockKeyFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockKey
     */
    select?: StockKeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the StockKey
     */
    omit?: StockKeyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockKeyInclude<ExtArgs> | null
    /**
     * Filter, which StockKey to fetch.
     */
    where?: StockKeyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StockKeys to fetch.
     */
    orderBy?: StockKeyOrderByWithRelationInput | StockKeyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for StockKeys.
     */
    cursor?: StockKeyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StockKeys from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StockKeys.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of StockKeys.
     */
    distinct?: StockKeyScalarFieldEnum | StockKeyScalarFieldEnum[]
  }

  /**
   * StockKey findMany
   */
  export type StockKeyFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockKey
     */
    select?: StockKeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the StockKey
     */
    omit?: StockKeyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockKeyInclude<ExtArgs> | null
    /**
     * Filter, which StockKeys to fetch.
     */
    where?: StockKeyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StockKeys to fetch.
     */
    orderBy?: StockKeyOrderByWithRelationInput | StockKeyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing StockKeys.
     */
    cursor?: StockKeyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StockKeys from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StockKeys.
     */
    skip?: number
    distinct?: StockKeyScalarFieldEnum | StockKeyScalarFieldEnum[]
  }

  /**
   * StockKey create
   */
  export type StockKeyCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockKey
     */
    select?: StockKeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the StockKey
     */
    omit?: StockKeyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockKeyInclude<ExtArgs> | null
    /**
     * The data needed to create a StockKey.
     */
    data: XOR<StockKeyCreateInput, StockKeyUncheckedCreateInput>
  }

  /**
   * StockKey createMany
   */
  export type StockKeyCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many StockKeys.
     */
    data: StockKeyCreateManyInput | StockKeyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * StockKey createManyAndReturn
   */
  export type StockKeyCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockKey
     */
    select?: StockKeySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the StockKey
     */
    omit?: StockKeyOmit<ExtArgs> | null
    /**
     * The data used to create many StockKeys.
     */
    data: StockKeyCreateManyInput | StockKeyCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockKeyIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * StockKey update
   */
  export type StockKeyUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockKey
     */
    select?: StockKeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the StockKey
     */
    omit?: StockKeyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockKeyInclude<ExtArgs> | null
    /**
     * The data needed to update a StockKey.
     */
    data: XOR<StockKeyUpdateInput, StockKeyUncheckedUpdateInput>
    /**
     * Choose, which StockKey to update.
     */
    where: StockKeyWhereUniqueInput
  }

  /**
   * StockKey updateMany
   */
  export type StockKeyUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update StockKeys.
     */
    data: XOR<StockKeyUpdateManyMutationInput, StockKeyUncheckedUpdateManyInput>
    /**
     * Filter which StockKeys to update
     */
    where?: StockKeyWhereInput
    /**
     * Limit how many StockKeys to update.
     */
    limit?: number
  }

  /**
   * StockKey updateManyAndReturn
   */
  export type StockKeyUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockKey
     */
    select?: StockKeySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the StockKey
     */
    omit?: StockKeyOmit<ExtArgs> | null
    /**
     * The data used to update StockKeys.
     */
    data: XOR<StockKeyUpdateManyMutationInput, StockKeyUncheckedUpdateManyInput>
    /**
     * Filter which StockKeys to update
     */
    where?: StockKeyWhereInput
    /**
     * Limit how many StockKeys to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockKeyIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * StockKey upsert
   */
  export type StockKeyUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockKey
     */
    select?: StockKeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the StockKey
     */
    omit?: StockKeyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockKeyInclude<ExtArgs> | null
    /**
     * The filter to search for the StockKey to update in case it exists.
     */
    where: StockKeyWhereUniqueInput
    /**
     * In case the StockKey found by the `where` argument doesn't exist, create a new StockKey with this data.
     */
    create: XOR<StockKeyCreateInput, StockKeyUncheckedCreateInput>
    /**
     * In case the StockKey was found with the provided `where` argument, update it with this data.
     */
    update: XOR<StockKeyUpdateInput, StockKeyUncheckedUpdateInput>
  }

  /**
   * StockKey delete
   */
  export type StockKeyDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockKey
     */
    select?: StockKeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the StockKey
     */
    omit?: StockKeyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockKeyInclude<ExtArgs> | null
    /**
     * Filter which StockKey to delete.
     */
    where: StockKeyWhereUniqueInput
  }

  /**
   * StockKey deleteMany
   */
  export type StockKeyDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which StockKeys to delete
     */
    where?: StockKeyWhereInput
    /**
     * Limit how many StockKeys to delete.
     */
    limit?: number
  }

  /**
   * StockKey without action
   */
  export type StockKeyDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockKey
     */
    select?: StockKeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the StockKey
     */
    omit?: StockKeyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockKeyInclude<ExtArgs> | null
  }


  /**
   * Model Order
   */

  export type AggregateOrder = {
    _count: OrderCountAggregateOutputType | null
    _avg: OrderAvgAggregateOutputType | null
    _sum: OrderSumAggregateOutputType | null
    _min: OrderMinAggregateOutputType | null
    _max: OrderMaxAggregateOutputType | null
  }

  export type OrderAvgAggregateOutputType = {
    id: number | null
    userId: number | null
    planId: number | null
    amount: number | null
    pspServer: number | null
  }

  export type OrderSumAggregateOutputType = {
    id: number | null
    userId: number | null
    planId: number | null
    amount: number | null
    pspServer: number | null
  }

  export type OrderMinAggregateOutputType = {
    id: number | null
    userId: number | null
    planId: number | null
    productName: string | null
    planLabel: string | null
    amount: number | null
    method: string | null
    status: string | null
    licenseKey: string | null
    gatewayRef: string | null
    pspServer: number | null
    createdAt: Date | null
  }

  export type OrderMaxAggregateOutputType = {
    id: number | null
    userId: number | null
    planId: number | null
    productName: string | null
    planLabel: string | null
    amount: number | null
    method: string | null
    status: string | null
    licenseKey: string | null
    gatewayRef: string | null
    pspServer: number | null
    createdAt: Date | null
  }

  export type OrderCountAggregateOutputType = {
    id: number
    userId: number
    planId: number
    productName: number
    planLabel: number
    amount: number
    method: number
    status: number
    licenseKey: number
    gatewayRef: number
    pspServer: number
    createdAt: number
    _all: number
  }


  export type OrderAvgAggregateInputType = {
    id?: true
    userId?: true
    planId?: true
    amount?: true
    pspServer?: true
  }

  export type OrderSumAggregateInputType = {
    id?: true
    userId?: true
    planId?: true
    amount?: true
    pspServer?: true
  }

  export type OrderMinAggregateInputType = {
    id?: true
    userId?: true
    planId?: true
    productName?: true
    planLabel?: true
    amount?: true
    method?: true
    status?: true
    licenseKey?: true
    gatewayRef?: true
    pspServer?: true
    createdAt?: true
  }

  export type OrderMaxAggregateInputType = {
    id?: true
    userId?: true
    planId?: true
    productName?: true
    planLabel?: true
    amount?: true
    method?: true
    status?: true
    licenseKey?: true
    gatewayRef?: true
    pspServer?: true
    createdAt?: true
  }

  export type OrderCountAggregateInputType = {
    id?: true
    userId?: true
    planId?: true
    productName?: true
    planLabel?: true
    amount?: true
    method?: true
    status?: true
    licenseKey?: true
    gatewayRef?: true
    pspServer?: true
    createdAt?: true
    _all?: true
  }

  export type OrderAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Order to aggregate.
     */
    where?: OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Orders
    **/
    _count?: true | OrderCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: OrderAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: OrderSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OrderMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OrderMaxAggregateInputType
  }

  export type GetOrderAggregateType<T extends OrderAggregateArgs> = {
        [P in keyof T & keyof AggregateOrder]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOrder[P]>
      : GetScalarType<T[P], AggregateOrder[P]>
  }




  export type OrderGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrderWhereInput
    orderBy?: OrderOrderByWithAggregationInput | OrderOrderByWithAggregationInput[]
    by: OrderScalarFieldEnum[] | OrderScalarFieldEnum
    having?: OrderScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OrderCountAggregateInputType | true
    _avg?: OrderAvgAggregateInputType
    _sum?: OrderSumAggregateInputType
    _min?: OrderMinAggregateInputType
    _max?: OrderMaxAggregateInputType
  }

  export type OrderGroupByOutputType = {
    id: number
    userId: number
    planId: number | null
    productName: string
    planLabel: string
    amount: number
    method: string
    status: string
    licenseKey: string | null
    gatewayRef: string | null
    pspServer: number
    createdAt: Date
    _count: OrderCountAggregateOutputType | null
    _avg: OrderAvgAggregateOutputType | null
    _sum: OrderSumAggregateOutputType | null
    _min: OrderMinAggregateOutputType | null
    _max: OrderMaxAggregateOutputType | null
  }

  type GetOrderGroupByPayload<T extends OrderGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OrderGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OrderGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OrderGroupByOutputType[P]>
            : GetScalarType<T[P], OrderGroupByOutputType[P]>
        }
      >
    >


  export type OrderSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    planId?: boolean
    productName?: boolean
    planLabel?: boolean
    amount?: boolean
    method?: boolean
    status?: boolean
    licenseKey?: boolean
    gatewayRef?: boolean
    pspServer?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    plan?: boolean | Order$planArgs<ExtArgs>
  }, ExtArgs["result"]["order"]>

  export type OrderSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    planId?: boolean
    productName?: boolean
    planLabel?: boolean
    amount?: boolean
    method?: boolean
    status?: boolean
    licenseKey?: boolean
    gatewayRef?: boolean
    pspServer?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    plan?: boolean | Order$planArgs<ExtArgs>
  }, ExtArgs["result"]["order"]>

  export type OrderSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    planId?: boolean
    productName?: boolean
    planLabel?: boolean
    amount?: boolean
    method?: boolean
    status?: boolean
    licenseKey?: boolean
    gatewayRef?: boolean
    pspServer?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    plan?: boolean | Order$planArgs<ExtArgs>
  }, ExtArgs["result"]["order"]>

  export type OrderSelectScalar = {
    id?: boolean
    userId?: boolean
    planId?: boolean
    productName?: boolean
    planLabel?: boolean
    amount?: boolean
    method?: boolean
    status?: boolean
    licenseKey?: boolean
    gatewayRef?: boolean
    pspServer?: boolean
    createdAt?: boolean
  }

  export type OrderOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "planId" | "productName" | "planLabel" | "amount" | "method" | "status" | "licenseKey" | "gatewayRef" | "pspServer" | "createdAt", ExtArgs["result"]["order"]>
  export type OrderInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    plan?: boolean | Order$planArgs<ExtArgs>
  }
  export type OrderIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    plan?: boolean | Order$planArgs<ExtArgs>
  }
  export type OrderIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    plan?: boolean | Order$planArgs<ExtArgs>
  }

  export type $OrderPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Order"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      plan: Prisma.$PlanPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      userId: number
      planId: number | null
      productName: string
      planLabel: string
      amount: number
      method: string
      status: string
      licenseKey: string | null
      gatewayRef: string | null
      pspServer: number
      createdAt: Date
    }, ExtArgs["result"]["order"]>
    composites: {}
  }

  type OrderGetPayload<S extends boolean | null | undefined | OrderDefaultArgs> = $Result.GetResult<Prisma.$OrderPayload, S>

  type OrderCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<OrderFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: OrderCountAggregateInputType | true
    }

  export interface OrderDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Order'], meta: { name: 'Order' } }
    /**
     * Find zero or one Order that matches the filter.
     * @param {OrderFindUniqueArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OrderFindUniqueArgs>(args: SelectSubset<T, OrderFindUniqueArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Order that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {OrderFindUniqueOrThrowArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OrderFindUniqueOrThrowArgs>(args: SelectSubset<T, OrderFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Order that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderFindFirstArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OrderFindFirstArgs>(args?: SelectSubset<T, OrderFindFirstArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Order that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderFindFirstOrThrowArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OrderFindFirstOrThrowArgs>(args?: SelectSubset<T, OrderFindFirstOrThrowArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Orders that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Orders
     * const orders = await prisma.order.findMany()
     * 
     * // Get first 10 Orders
     * const orders = await prisma.order.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const orderWithIdOnly = await prisma.order.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OrderFindManyArgs>(args?: SelectSubset<T, OrderFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Order.
     * @param {OrderCreateArgs} args - Arguments to create a Order.
     * @example
     * // Create one Order
     * const Order = await prisma.order.create({
     *   data: {
     *     // ... data to create a Order
     *   }
     * })
     * 
     */
    create<T extends OrderCreateArgs>(args: SelectSubset<T, OrderCreateArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Orders.
     * @param {OrderCreateManyArgs} args - Arguments to create many Orders.
     * @example
     * // Create many Orders
     * const order = await prisma.order.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OrderCreateManyArgs>(args?: SelectSubset<T, OrderCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Orders and returns the data saved in the database.
     * @param {OrderCreateManyAndReturnArgs} args - Arguments to create many Orders.
     * @example
     * // Create many Orders
     * const order = await prisma.order.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Orders and only return the `id`
     * const orderWithIdOnly = await prisma.order.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OrderCreateManyAndReturnArgs>(args?: SelectSubset<T, OrderCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Order.
     * @param {OrderDeleteArgs} args - Arguments to delete one Order.
     * @example
     * // Delete one Order
     * const Order = await prisma.order.delete({
     *   where: {
     *     // ... filter to delete one Order
     *   }
     * })
     * 
     */
    delete<T extends OrderDeleteArgs>(args: SelectSubset<T, OrderDeleteArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Order.
     * @param {OrderUpdateArgs} args - Arguments to update one Order.
     * @example
     * // Update one Order
     * const order = await prisma.order.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OrderUpdateArgs>(args: SelectSubset<T, OrderUpdateArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Orders.
     * @param {OrderDeleteManyArgs} args - Arguments to filter Orders to delete.
     * @example
     * // Delete a few Orders
     * const { count } = await prisma.order.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OrderDeleteManyArgs>(args?: SelectSubset<T, OrderDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Orders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Orders
     * const order = await prisma.order.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OrderUpdateManyArgs>(args: SelectSubset<T, OrderUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Orders and returns the data updated in the database.
     * @param {OrderUpdateManyAndReturnArgs} args - Arguments to update many Orders.
     * @example
     * // Update many Orders
     * const order = await prisma.order.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Orders and only return the `id`
     * const orderWithIdOnly = await prisma.order.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends OrderUpdateManyAndReturnArgs>(args: SelectSubset<T, OrderUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Order.
     * @param {OrderUpsertArgs} args - Arguments to update or create a Order.
     * @example
     * // Update or create a Order
     * const order = await prisma.order.upsert({
     *   create: {
     *     // ... data to create a Order
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Order we want to update
     *   }
     * })
     */
    upsert<T extends OrderUpsertArgs>(args: SelectSubset<T, OrderUpsertArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Orders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderCountArgs} args - Arguments to filter Orders to count.
     * @example
     * // Count the number of Orders
     * const count = await prisma.order.count({
     *   where: {
     *     // ... the filter for the Orders we want to count
     *   }
     * })
    **/
    count<T extends OrderCountArgs>(
      args?: Subset<T, OrderCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OrderCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Order.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends OrderAggregateArgs>(args: Subset<T, OrderAggregateArgs>): Prisma.PrismaPromise<GetOrderAggregateType<T>>

    /**
     * Group by Order.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends OrderGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OrderGroupByArgs['orderBy'] }
        : { orderBy?: OrderGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, OrderGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOrderGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Order model
   */
  readonly fields: OrderFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Order.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OrderClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    plan<T extends Order$planArgs<ExtArgs> = {}>(args?: Subset<T, Order$planArgs<ExtArgs>>): Prisma__PlanClient<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Order model
   */
  interface OrderFieldRefs {
    readonly id: FieldRef<"Order", 'Int'>
    readonly userId: FieldRef<"Order", 'Int'>
    readonly planId: FieldRef<"Order", 'Int'>
    readonly productName: FieldRef<"Order", 'String'>
    readonly planLabel: FieldRef<"Order", 'String'>
    readonly amount: FieldRef<"Order", 'Int'>
    readonly method: FieldRef<"Order", 'String'>
    readonly status: FieldRef<"Order", 'String'>
    readonly licenseKey: FieldRef<"Order", 'String'>
    readonly gatewayRef: FieldRef<"Order", 'String'>
    readonly pspServer: FieldRef<"Order", 'Int'>
    readonly createdAt: FieldRef<"Order", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Order findUnique
   */
  export type OrderFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter, which Order to fetch.
     */
    where: OrderWhereUniqueInput
  }

  /**
   * Order findUniqueOrThrow
   */
  export type OrderFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter, which Order to fetch.
     */
    where: OrderWhereUniqueInput
  }

  /**
   * Order findFirst
   */
  export type OrderFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter, which Order to fetch.
     */
    where?: OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Orders.
     */
    cursor?: OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Orders.
     */
    distinct?: OrderScalarFieldEnum | OrderScalarFieldEnum[]
  }

  /**
   * Order findFirstOrThrow
   */
  export type OrderFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter, which Order to fetch.
     */
    where?: OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Orders.
     */
    cursor?: OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Orders.
     */
    distinct?: OrderScalarFieldEnum | OrderScalarFieldEnum[]
  }

  /**
   * Order findMany
   */
  export type OrderFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter, which Orders to fetch.
     */
    where?: OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Orders.
     */
    cursor?: OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    distinct?: OrderScalarFieldEnum | OrderScalarFieldEnum[]
  }

  /**
   * Order create
   */
  export type OrderCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * The data needed to create a Order.
     */
    data: XOR<OrderCreateInput, OrderUncheckedCreateInput>
  }

  /**
   * Order createMany
   */
  export type OrderCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Orders.
     */
    data: OrderCreateManyInput | OrderCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Order createManyAndReturn
   */
  export type OrderCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * The data used to create many Orders.
     */
    data: OrderCreateManyInput | OrderCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Order update
   */
  export type OrderUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * The data needed to update a Order.
     */
    data: XOR<OrderUpdateInput, OrderUncheckedUpdateInput>
    /**
     * Choose, which Order to update.
     */
    where: OrderWhereUniqueInput
  }

  /**
   * Order updateMany
   */
  export type OrderUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Orders.
     */
    data: XOR<OrderUpdateManyMutationInput, OrderUncheckedUpdateManyInput>
    /**
     * Filter which Orders to update
     */
    where?: OrderWhereInput
    /**
     * Limit how many Orders to update.
     */
    limit?: number
  }

  /**
   * Order updateManyAndReturn
   */
  export type OrderUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * The data used to update Orders.
     */
    data: XOR<OrderUpdateManyMutationInput, OrderUncheckedUpdateManyInput>
    /**
     * Filter which Orders to update
     */
    where?: OrderWhereInput
    /**
     * Limit how many Orders to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Order upsert
   */
  export type OrderUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * The filter to search for the Order to update in case it exists.
     */
    where: OrderWhereUniqueInput
    /**
     * In case the Order found by the `where` argument doesn't exist, create a new Order with this data.
     */
    create: XOR<OrderCreateInput, OrderUncheckedCreateInput>
    /**
     * In case the Order was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OrderUpdateInput, OrderUncheckedUpdateInput>
  }

  /**
   * Order delete
   */
  export type OrderDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter which Order to delete.
     */
    where: OrderWhereUniqueInput
  }

  /**
   * Order deleteMany
   */
  export type OrderDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Orders to delete
     */
    where?: OrderWhereInput
    /**
     * Limit how many Orders to delete.
     */
    limit?: number
  }

  /**
   * Order.plan
   */
  export type Order$planArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanInclude<ExtArgs> | null
    where?: PlanWhereInput
  }

  /**
   * Order without action
   */
  export type OrderDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
  }


  /**
   * Model LicenseKey
   */

  export type AggregateLicenseKey = {
    _count: LicenseKeyCountAggregateOutputType | null
    _avg: LicenseKeyAvgAggregateOutputType | null
    _sum: LicenseKeySumAggregateOutputType | null
    _min: LicenseKeyMinAggregateOutputType | null
    _max: LicenseKeyMaxAggregateOutputType | null
  }

  export type LicenseKeyAvgAggregateOutputType = {
    id: number | null
    userId: number | null
    orderId: number | null
  }

  export type LicenseKeySumAggregateOutputType = {
    id: number | null
    userId: number | null
    orderId: number | null
  }

  export type LicenseKeyMinAggregateOutputType = {
    id: number | null
    userId: number | null
    orderId: number | null
    productName: string | null
    planLabel: string | null
    keyValue: string | null
    createdAt: Date | null
  }

  export type LicenseKeyMaxAggregateOutputType = {
    id: number | null
    userId: number | null
    orderId: number | null
    productName: string | null
    planLabel: string | null
    keyValue: string | null
    createdAt: Date | null
  }

  export type LicenseKeyCountAggregateOutputType = {
    id: number
    userId: number
    orderId: number
    productName: number
    planLabel: number
    keyValue: number
    createdAt: number
    _all: number
  }


  export type LicenseKeyAvgAggregateInputType = {
    id?: true
    userId?: true
    orderId?: true
  }

  export type LicenseKeySumAggregateInputType = {
    id?: true
    userId?: true
    orderId?: true
  }

  export type LicenseKeyMinAggregateInputType = {
    id?: true
    userId?: true
    orderId?: true
    productName?: true
    planLabel?: true
    keyValue?: true
    createdAt?: true
  }

  export type LicenseKeyMaxAggregateInputType = {
    id?: true
    userId?: true
    orderId?: true
    productName?: true
    planLabel?: true
    keyValue?: true
    createdAt?: true
  }

  export type LicenseKeyCountAggregateInputType = {
    id?: true
    userId?: true
    orderId?: true
    productName?: true
    planLabel?: true
    keyValue?: true
    createdAt?: true
    _all?: true
  }

  export type LicenseKeyAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LicenseKey to aggregate.
     */
    where?: LicenseKeyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LicenseKeys to fetch.
     */
    orderBy?: LicenseKeyOrderByWithRelationInput | LicenseKeyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: LicenseKeyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LicenseKeys from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LicenseKeys.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned LicenseKeys
    **/
    _count?: true | LicenseKeyCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: LicenseKeyAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: LicenseKeySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LicenseKeyMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LicenseKeyMaxAggregateInputType
  }

  export type GetLicenseKeyAggregateType<T extends LicenseKeyAggregateArgs> = {
        [P in keyof T & keyof AggregateLicenseKey]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLicenseKey[P]>
      : GetScalarType<T[P], AggregateLicenseKey[P]>
  }




  export type LicenseKeyGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LicenseKeyWhereInput
    orderBy?: LicenseKeyOrderByWithAggregationInput | LicenseKeyOrderByWithAggregationInput[]
    by: LicenseKeyScalarFieldEnum[] | LicenseKeyScalarFieldEnum
    having?: LicenseKeyScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LicenseKeyCountAggregateInputType | true
    _avg?: LicenseKeyAvgAggregateInputType
    _sum?: LicenseKeySumAggregateInputType
    _min?: LicenseKeyMinAggregateInputType
    _max?: LicenseKeyMaxAggregateInputType
  }

  export type LicenseKeyGroupByOutputType = {
    id: number
    userId: number
    orderId: number
    productName: string
    planLabel: string
    keyValue: string
    createdAt: Date
    _count: LicenseKeyCountAggregateOutputType | null
    _avg: LicenseKeyAvgAggregateOutputType | null
    _sum: LicenseKeySumAggregateOutputType | null
    _min: LicenseKeyMinAggregateOutputType | null
    _max: LicenseKeyMaxAggregateOutputType | null
  }

  type GetLicenseKeyGroupByPayload<T extends LicenseKeyGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LicenseKeyGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LicenseKeyGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LicenseKeyGroupByOutputType[P]>
            : GetScalarType<T[P], LicenseKeyGroupByOutputType[P]>
        }
      >
    >


  export type LicenseKeySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    orderId?: boolean
    productName?: boolean
    planLabel?: boolean
    keyValue?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["licenseKey"]>

  export type LicenseKeySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    orderId?: boolean
    productName?: boolean
    planLabel?: boolean
    keyValue?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["licenseKey"]>

  export type LicenseKeySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    orderId?: boolean
    productName?: boolean
    planLabel?: boolean
    keyValue?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["licenseKey"]>

  export type LicenseKeySelectScalar = {
    id?: boolean
    userId?: boolean
    orderId?: boolean
    productName?: boolean
    planLabel?: boolean
    keyValue?: boolean
    createdAt?: boolean
  }

  export type LicenseKeyOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "orderId" | "productName" | "planLabel" | "keyValue" | "createdAt", ExtArgs["result"]["licenseKey"]>
  export type LicenseKeyInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type LicenseKeyIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type LicenseKeyIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $LicenseKeyPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "LicenseKey"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      userId: number
      orderId: number
      productName: string
      planLabel: string
      keyValue: string
      createdAt: Date
    }, ExtArgs["result"]["licenseKey"]>
    composites: {}
  }

  type LicenseKeyGetPayload<S extends boolean | null | undefined | LicenseKeyDefaultArgs> = $Result.GetResult<Prisma.$LicenseKeyPayload, S>

  type LicenseKeyCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<LicenseKeyFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: LicenseKeyCountAggregateInputType | true
    }

  export interface LicenseKeyDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['LicenseKey'], meta: { name: 'LicenseKey' } }
    /**
     * Find zero or one LicenseKey that matches the filter.
     * @param {LicenseKeyFindUniqueArgs} args - Arguments to find a LicenseKey
     * @example
     * // Get one LicenseKey
     * const licenseKey = await prisma.licenseKey.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LicenseKeyFindUniqueArgs>(args: SelectSubset<T, LicenseKeyFindUniqueArgs<ExtArgs>>): Prisma__LicenseKeyClient<$Result.GetResult<Prisma.$LicenseKeyPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one LicenseKey that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {LicenseKeyFindUniqueOrThrowArgs} args - Arguments to find a LicenseKey
     * @example
     * // Get one LicenseKey
     * const licenseKey = await prisma.licenseKey.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LicenseKeyFindUniqueOrThrowArgs>(args: SelectSubset<T, LicenseKeyFindUniqueOrThrowArgs<ExtArgs>>): Prisma__LicenseKeyClient<$Result.GetResult<Prisma.$LicenseKeyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LicenseKey that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LicenseKeyFindFirstArgs} args - Arguments to find a LicenseKey
     * @example
     * // Get one LicenseKey
     * const licenseKey = await prisma.licenseKey.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LicenseKeyFindFirstArgs>(args?: SelectSubset<T, LicenseKeyFindFirstArgs<ExtArgs>>): Prisma__LicenseKeyClient<$Result.GetResult<Prisma.$LicenseKeyPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LicenseKey that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LicenseKeyFindFirstOrThrowArgs} args - Arguments to find a LicenseKey
     * @example
     * // Get one LicenseKey
     * const licenseKey = await prisma.licenseKey.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LicenseKeyFindFirstOrThrowArgs>(args?: SelectSubset<T, LicenseKeyFindFirstOrThrowArgs<ExtArgs>>): Prisma__LicenseKeyClient<$Result.GetResult<Prisma.$LicenseKeyPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more LicenseKeys that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LicenseKeyFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all LicenseKeys
     * const licenseKeys = await prisma.licenseKey.findMany()
     * 
     * // Get first 10 LicenseKeys
     * const licenseKeys = await prisma.licenseKey.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const licenseKeyWithIdOnly = await prisma.licenseKey.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends LicenseKeyFindManyArgs>(args?: SelectSubset<T, LicenseKeyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LicenseKeyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a LicenseKey.
     * @param {LicenseKeyCreateArgs} args - Arguments to create a LicenseKey.
     * @example
     * // Create one LicenseKey
     * const LicenseKey = await prisma.licenseKey.create({
     *   data: {
     *     // ... data to create a LicenseKey
     *   }
     * })
     * 
     */
    create<T extends LicenseKeyCreateArgs>(args: SelectSubset<T, LicenseKeyCreateArgs<ExtArgs>>): Prisma__LicenseKeyClient<$Result.GetResult<Prisma.$LicenseKeyPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many LicenseKeys.
     * @param {LicenseKeyCreateManyArgs} args - Arguments to create many LicenseKeys.
     * @example
     * // Create many LicenseKeys
     * const licenseKey = await prisma.licenseKey.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends LicenseKeyCreateManyArgs>(args?: SelectSubset<T, LicenseKeyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many LicenseKeys and returns the data saved in the database.
     * @param {LicenseKeyCreateManyAndReturnArgs} args - Arguments to create many LicenseKeys.
     * @example
     * // Create many LicenseKeys
     * const licenseKey = await prisma.licenseKey.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many LicenseKeys and only return the `id`
     * const licenseKeyWithIdOnly = await prisma.licenseKey.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends LicenseKeyCreateManyAndReturnArgs>(args?: SelectSubset<T, LicenseKeyCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LicenseKeyPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a LicenseKey.
     * @param {LicenseKeyDeleteArgs} args - Arguments to delete one LicenseKey.
     * @example
     * // Delete one LicenseKey
     * const LicenseKey = await prisma.licenseKey.delete({
     *   where: {
     *     // ... filter to delete one LicenseKey
     *   }
     * })
     * 
     */
    delete<T extends LicenseKeyDeleteArgs>(args: SelectSubset<T, LicenseKeyDeleteArgs<ExtArgs>>): Prisma__LicenseKeyClient<$Result.GetResult<Prisma.$LicenseKeyPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one LicenseKey.
     * @param {LicenseKeyUpdateArgs} args - Arguments to update one LicenseKey.
     * @example
     * // Update one LicenseKey
     * const licenseKey = await prisma.licenseKey.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends LicenseKeyUpdateArgs>(args: SelectSubset<T, LicenseKeyUpdateArgs<ExtArgs>>): Prisma__LicenseKeyClient<$Result.GetResult<Prisma.$LicenseKeyPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more LicenseKeys.
     * @param {LicenseKeyDeleteManyArgs} args - Arguments to filter LicenseKeys to delete.
     * @example
     * // Delete a few LicenseKeys
     * const { count } = await prisma.licenseKey.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends LicenseKeyDeleteManyArgs>(args?: SelectSubset<T, LicenseKeyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LicenseKeys.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LicenseKeyUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many LicenseKeys
     * const licenseKey = await prisma.licenseKey.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends LicenseKeyUpdateManyArgs>(args: SelectSubset<T, LicenseKeyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LicenseKeys and returns the data updated in the database.
     * @param {LicenseKeyUpdateManyAndReturnArgs} args - Arguments to update many LicenseKeys.
     * @example
     * // Update many LicenseKeys
     * const licenseKey = await prisma.licenseKey.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more LicenseKeys and only return the `id`
     * const licenseKeyWithIdOnly = await prisma.licenseKey.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends LicenseKeyUpdateManyAndReturnArgs>(args: SelectSubset<T, LicenseKeyUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LicenseKeyPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one LicenseKey.
     * @param {LicenseKeyUpsertArgs} args - Arguments to update or create a LicenseKey.
     * @example
     * // Update or create a LicenseKey
     * const licenseKey = await prisma.licenseKey.upsert({
     *   create: {
     *     // ... data to create a LicenseKey
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the LicenseKey we want to update
     *   }
     * })
     */
    upsert<T extends LicenseKeyUpsertArgs>(args: SelectSubset<T, LicenseKeyUpsertArgs<ExtArgs>>): Prisma__LicenseKeyClient<$Result.GetResult<Prisma.$LicenseKeyPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of LicenseKeys.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LicenseKeyCountArgs} args - Arguments to filter LicenseKeys to count.
     * @example
     * // Count the number of LicenseKeys
     * const count = await prisma.licenseKey.count({
     *   where: {
     *     // ... the filter for the LicenseKeys we want to count
     *   }
     * })
    **/
    count<T extends LicenseKeyCountArgs>(
      args?: Subset<T, LicenseKeyCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LicenseKeyCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a LicenseKey.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LicenseKeyAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends LicenseKeyAggregateArgs>(args: Subset<T, LicenseKeyAggregateArgs>): Prisma.PrismaPromise<GetLicenseKeyAggregateType<T>>

    /**
     * Group by LicenseKey.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LicenseKeyGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends LicenseKeyGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: LicenseKeyGroupByArgs['orderBy'] }
        : { orderBy?: LicenseKeyGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, LicenseKeyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLicenseKeyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the LicenseKey model
   */
  readonly fields: LicenseKeyFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for LicenseKey.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__LicenseKeyClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the LicenseKey model
   */
  interface LicenseKeyFieldRefs {
    readonly id: FieldRef<"LicenseKey", 'Int'>
    readonly userId: FieldRef<"LicenseKey", 'Int'>
    readonly orderId: FieldRef<"LicenseKey", 'Int'>
    readonly productName: FieldRef<"LicenseKey", 'String'>
    readonly planLabel: FieldRef<"LicenseKey", 'String'>
    readonly keyValue: FieldRef<"LicenseKey", 'String'>
    readonly createdAt: FieldRef<"LicenseKey", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * LicenseKey findUnique
   */
  export type LicenseKeyFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LicenseKey
     */
    select?: LicenseKeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the LicenseKey
     */
    omit?: LicenseKeyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LicenseKeyInclude<ExtArgs> | null
    /**
     * Filter, which LicenseKey to fetch.
     */
    where: LicenseKeyWhereUniqueInput
  }

  /**
   * LicenseKey findUniqueOrThrow
   */
  export type LicenseKeyFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LicenseKey
     */
    select?: LicenseKeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the LicenseKey
     */
    omit?: LicenseKeyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LicenseKeyInclude<ExtArgs> | null
    /**
     * Filter, which LicenseKey to fetch.
     */
    where: LicenseKeyWhereUniqueInput
  }

  /**
   * LicenseKey findFirst
   */
  export type LicenseKeyFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LicenseKey
     */
    select?: LicenseKeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the LicenseKey
     */
    omit?: LicenseKeyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LicenseKeyInclude<ExtArgs> | null
    /**
     * Filter, which LicenseKey to fetch.
     */
    where?: LicenseKeyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LicenseKeys to fetch.
     */
    orderBy?: LicenseKeyOrderByWithRelationInput | LicenseKeyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LicenseKeys.
     */
    cursor?: LicenseKeyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LicenseKeys from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LicenseKeys.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LicenseKeys.
     */
    distinct?: LicenseKeyScalarFieldEnum | LicenseKeyScalarFieldEnum[]
  }

  /**
   * LicenseKey findFirstOrThrow
   */
  export type LicenseKeyFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LicenseKey
     */
    select?: LicenseKeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the LicenseKey
     */
    omit?: LicenseKeyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LicenseKeyInclude<ExtArgs> | null
    /**
     * Filter, which LicenseKey to fetch.
     */
    where?: LicenseKeyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LicenseKeys to fetch.
     */
    orderBy?: LicenseKeyOrderByWithRelationInput | LicenseKeyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LicenseKeys.
     */
    cursor?: LicenseKeyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LicenseKeys from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LicenseKeys.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LicenseKeys.
     */
    distinct?: LicenseKeyScalarFieldEnum | LicenseKeyScalarFieldEnum[]
  }

  /**
   * LicenseKey findMany
   */
  export type LicenseKeyFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LicenseKey
     */
    select?: LicenseKeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the LicenseKey
     */
    omit?: LicenseKeyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LicenseKeyInclude<ExtArgs> | null
    /**
     * Filter, which LicenseKeys to fetch.
     */
    where?: LicenseKeyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LicenseKeys to fetch.
     */
    orderBy?: LicenseKeyOrderByWithRelationInput | LicenseKeyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing LicenseKeys.
     */
    cursor?: LicenseKeyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LicenseKeys from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LicenseKeys.
     */
    skip?: number
    distinct?: LicenseKeyScalarFieldEnum | LicenseKeyScalarFieldEnum[]
  }

  /**
   * LicenseKey create
   */
  export type LicenseKeyCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LicenseKey
     */
    select?: LicenseKeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the LicenseKey
     */
    omit?: LicenseKeyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LicenseKeyInclude<ExtArgs> | null
    /**
     * The data needed to create a LicenseKey.
     */
    data: XOR<LicenseKeyCreateInput, LicenseKeyUncheckedCreateInput>
  }

  /**
   * LicenseKey createMany
   */
  export type LicenseKeyCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many LicenseKeys.
     */
    data: LicenseKeyCreateManyInput | LicenseKeyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * LicenseKey createManyAndReturn
   */
  export type LicenseKeyCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LicenseKey
     */
    select?: LicenseKeySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the LicenseKey
     */
    omit?: LicenseKeyOmit<ExtArgs> | null
    /**
     * The data used to create many LicenseKeys.
     */
    data: LicenseKeyCreateManyInput | LicenseKeyCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LicenseKeyIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * LicenseKey update
   */
  export type LicenseKeyUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LicenseKey
     */
    select?: LicenseKeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the LicenseKey
     */
    omit?: LicenseKeyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LicenseKeyInclude<ExtArgs> | null
    /**
     * The data needed to update a LicenseKey.
     */
    data: XOR<LicenseKeyUpdateInput, LicenseKeyUncheckedUpdateInput>
    /**
     * Choose, which LicenseKey to update.
     */
    where: LicenseKeyWhereUniqueInput
  }

  /**
   * LicenseKey updateMany
   */
  export type LicenseKeyUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update LicenseKeys.
     */
    data: XOR<LicenseKeyUpdateManyMutationInput, LicenseKeyUncheckedUpdateManyInput>
    /**
     * Filter which LicenseKeys to update
     */
    where?: LicenseKeyWhereInput
    /**
     * Limit how many LicenseKeys to update.
     */
    limit?: number
  }

  /**
   * LicenseKey updateManyAndReturn
   */
  export type LicenseKeyUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LicenseKey
     */
    select?: LicenseKeySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the LicenseKey
     */
    omit?: LicenseKeyOmit<ExtArgs> | null
    /**
     * The data used to update LicenseKeys.
     */
    data: XOR<LicenseKeyUpdateManyMutationInput, LicenseKeyUncheckedUpdateManyInput>
    /**
     * Filter which LicenseKeys to update
     */
    where?: LicenseKeyWhereInput
    /**
     * Limit how many LicenseKeys to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LicenseKeyIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * LicenseKey upsert
   */
  export type LicenseKeyUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LicenseKey
     */
    select?: LicenseKeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the LicenseKey
     */
    omit?: LicenseKeyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LicenseKeyInclude<ExtArgs> | null
    /**
     * The filter to search for the LicenseKey to update in case it exists.
     */
    where: LicenseKeyWhereUniqueInput
    /**
     * In case the LicenseKey found by the `where` argument doesn't exist, create a new LicenseKey with this data.
     */
    create: XOR<LicenseKeyCreateInput, LicenseKeyUncheckedCreateInput>
    /**
     * In case the LicenseKey was found with the provided `where` argument, update it with this data.
     */
    update: XOR<LicenseKeyUpdateInput, LicenseKeyUncheckedUpdateInput>
  }

  /**
   * LicenseKey delete
   */
  export type LicenseKeyDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LicenseKey
     */
    select?: LicenseKeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the LicenseKey
     */
    omit?: LicenseKeyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LicenseKeyInclude<ExtArgs> | null
    /**
     * Filter which LicenseKey to delete.
     */
    where: LicenseKeyWhereUniqueInput
  }

  /**
   * LicenseKey deleteMany
   */
  export type LicenseKeyDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LicenseKeys to delete
     */
    where?: LicenseKeyWhereInput
    /**
     * Limit how many LicenseKeys to delete.
     */
    limit?: number
  }

  /**
   * LicenseKey without action
   */
  export type LicenseKeyDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LicenseKey
     */
    select?: LicenseKeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the LicenseKey
     */
    omit?: LicenseKeyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LicenseKeyInclude<ExtArgs> | null
  }


  /**
   * Model WalletTx
   */

  export type AggregateWalletTx = {
    _count: WalletTxCountAggregateOutputType | null
    _avg: WalletTxAvgAggregateOutputType | null
    _sum: WalletTxSumAggregateOutputType | null
    _min: WalletTxMinAggregateOutputType | null
    _max: WalletTxMaxAggregateOutputType | null
  }

  export type WalletTxAvgAggregateOutputType = {
    id: number | null
    userId: number | null
    amount: number | null
  }

  export type WalletTxSumAggregateOutputType = {
    id: number | null
    userId: number | null
    amount: number | null
  }

  export type WalletTxMinAggregateOutputType = {
    id: number | null
    userId: number | null
    type: string | null
    amount: number | null
    note: string | null
    createdAt: Date | null
  }

  export type WalletTxMaxAggregateOutputType = {
    id: number | null
    userId: number | null
    type: string | null
    amount: number | null
    note: string | null
    createdAt: Date | null
  }

  export type WalletTxCountAggregateOutputType = {
    id: number
    userId: number
    type: number
    amount: number
    note: number
    createdAt: number
    _all: number
  }


  export type WalletTxAvgAggregateInputType = {
    id?: true
    userId?: true
    amount?: true
  }

  export type WalletTxSumAggregateInputType = {
    id?: true
    userId?: true
    amount?: true
  }

  export type WalletTxMinAggregateInputType = {
    id?: true
    userId?: true
    type?: true
    amount?: true
    note?: true
    createdAt?: true
  }

  export type WalletTxMaxAggregateInputType = {
    id?: true
    userId?: true
    type?: true
    amount?: true
    note?: true
    createdAt?: true
  }

  export type WalletTxCountAggregateInputType = {
    id?: true
    userId?: true
    type?: true
    amount?: true
    note?: true
    createdAt?: true
    _all?: true
  }

  export type WalletTxAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WalletTx to aggregate.
     */
    where?: WalletTxWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WalletTxes to fetch.
     */
    orderBy?: WalletTxOrderByWithRelationInput | WalletTxOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WalletTxWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WalletTxes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WalletTxes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WalletTxes
    **/
    _count?: true | WalletTxCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WalletTxAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WalletTxSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WalletTxMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WalletTxMaxAggregateInputType
  }

  export type GetWalletTxAggregateType<T extends WalletTxAggregateArgs> = {
        [P in keyof T & keyof AggregateWalletTx]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWalletTx[P]>
      : GetScalarType<T[P], AggregateWalletTx[P]>
  }




  export type WalletTxGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WalletTxWhereInput
    orderBy?: WalletTxOrderByWithAggregationInput | WalletTxOrderByWithAggregationInput[]
    by: WalletTxScalarFieldEnum[] | WalletTxScalarFieldEnum
    having?: WalletTxScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WalletTxCountAggregateInputType | true
    _avg?: WalletTxAvgAggregateInputType
    _sum?: WalletTxSumAggregateInputType
    _min?: WalletTxMinAggregateInputType
    _max?: WalletTxMaxAggregateInputType
  }

  export type WalletTxGroupByOutputType = {
    id: number
    userId: number
    type: string
    amount: number
    note: string | null
    createdAt: Date
    _count: WalletTxCountAggregateOutputType | null
    _avg: WalletTxAvgAggregateOutputType | null
    _sum: WalletTxSumAggregateOutputType | null
    _min: WalletTxMinAggregateOutputType | null
    _max: WalletTxMaxAggregateOutputType | null
  }

  type GetWalletTxGroupByPayload<T extends WalletTxGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WalletTxGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WalletTxGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WalletTxGroupByOutputType[P]>
            : GetScalarType<T[P], WalletTxGroupByOutputType[P]>
        }
      >
    >


  export type WalletTxSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    type?: boolean
    amount?: boolean
    note?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["walletTx"]>

  export type WalletTxSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    type?: boolean
    amount?: boolean
    note?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["walletTx"]>

  export type WalletTxSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    type?: boolean
    amount?: boolean
    note?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["walletTx"]>

  export type WalletTxSelectScalar = {
    id?: boolean
    userId?: boolean
    type?: boolean
    amount?: boolean
    note?: boolean
    createdAt?: boolean
  }

  export type WalletTxOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "type" | "amount" | "note" | "createdAt", ExtArgs["result"]["walletTx"]>
  export type WalletTxInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type WalletTxIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type WalletTxIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $WalletTxPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WalletTx"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      userId: number
      type: string
      amount: number
      note: string | null
      createdAt: Date
    }, ExtArgs["result"]["walletTx"]>
    composites: {}
  }

  type WalletTxGetPayload<S extends boolean | null | undefined | WalletTxDefaultArgs> = $Result.GetResult<Prisma.$WalletTxPayload, S>

  type WalletTxCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WalletTxFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WalletTxCountAggregateInputType | true
    }

  export interface WalletTxDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WalletTx'], meta: { name: 'WalletTx' } }
    /**
     * Find zero or one WalletTx that matches the filter.
     * @param {WalletTxFindUniqueArgs} args - Arguments to find a WalletTx
     * @example
     * // Get one WalletTx
     * const walletTx = await prisma.walletTx.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WalletTxFindUniqueArgs>(args: SelectSubset<T, WalletTxFindUniqueArgs<ExtArgs>>): Prisma__WalletTxClient<$Result.GetResult<Prisma.$WalletTxPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WalletTx that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WalletTxFindUniqueOrThrowArgs} args - Arguments to find a WalletTx
     * @example
     * // Get one WalletTx
     * const walletTx = await prisma.walletTx.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WalletTxFindUniqueOrThrowArgs>(args: SelectSubset<T, WalletTxFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WalletTxClient<$Result.GetResult<Prisma.$WalletTxPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WalletTx that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WalletTxFindFirstArgs} args - Arguments to find a WalletTx
     * @example
     * // Get one WalletTx
     * const walletTx = await prisma.walletTx.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WalletTxFindFirstArgs>(args?: SelectSubset<T, WalletTxFindFirstArgs<ExtArgs>>): Prisma__WalletTxClient<$Result.GetResult<Prisma.$WalletTxPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WalletTx that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WalletTxFindFirstOrThrowArgs} args - Arguments to find a WalletTx
     * @example
     * // Get one WalletTx
     * const walletTx = await prisma.walletTx.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WalletTxFindFirstOrThrowArgs>(args?: SelectSubset<T, WalletTxFindFirstOrThrowArgs<ExtArgs>>): Prisma__WalletTxClient<$Result.GetResult<Prisma.$WalletTxPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WalletTxes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WalletTxFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WalletTxes
     * const walletTxes = await prisma.walletTx.findMany()
     * 
     * // Get first 10 WalletTxes
     * const walletTxes = await prisma.walletTx.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const walletTxWithIdOnly = await prisma.walletTx.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WalletTxFindManyArgs>(args?: SelectSubset<T, WalletTxFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WalletTxPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WalletTx.
     * @param {WalletTxCreateArgs} args - Arguments to create a WalletTx.
     * @example
     * // Create one WalletTx
     * const WalletTx = await prisma.walletTx.create({
     *   data: {
     *     // ... data to create a WalletTx
     *   }
     * })
     * 
     */
    create<T extends WalletTxCreateArgs>(args: SelectSubset<T, WalletTxCreateArgs<ExtArgs>>): Prisma__WalletTxClient<$Result.GetResult<Prisma.$WalletTxPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WalletTxes.
     * @param {WalletTxCreateManyArgs} args - Arguments to create many WalletTxes.
     * @example
     * // Create many WalletTxes
     * const walletTx = await prisma.walletTx.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WalletTxCreateManyArgs>(args?: SelectSubset<T, WalletTxCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WalletTxes and returns the data saved in the database.
     * @param {WalletTxCreateManyAndReturnArgs} args - Arguments to create many WalletTxes.
     * @example
     * // Create many WalletTxes
     * const walletTx = await prisma.walletTx.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WalletTxes and only return the `id`
     * const walletTxWithIdOnly = await prisma.walletTx.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WalletTxCreateManyAndReturnArgs>(args?: SelectSubset<T, WalletTxCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WalletTxPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WalletTx.
     * @param {WalletTxDeleteArgs} args - Arguments to delete one WalletTx.
     * @example
     * // Delete one WalletTx
     * const WalletTx = await prisma.walletTx.delete({
     *   where: {
     *     // ... filter to delete one WalletTx
     *   }
     * })
     * 
     */
    delete<T extends WalletTxDeleteArgs>(args: SelectSubset<T, WalletTxDeleteArgs<ExtArgs>>): Prisma__WalletTxClient<$Result.GetResult<Prisma.$WalletTxPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WalletTx.
     * @param {WalletTxUpdateArgs} args - Arguments to update one WalletTx.
     * @example
     * // Update one WalletTx
     * const walletTx = await prisma.walletTx.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WalletTxUpdateArgs>(args: SelectSubset<T, WalletTxUpdateArgs<ExtArgs>>): Prisma__WalletTxClient<$Result.GetResult<Prisma.$WalletTxPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WalletTxes.
     * @param {WalletTxDeleteManyArgs} args - Arguments to filter WalletTxes to delete.
     * @example
     * // Delete a few WalletTxes
     * const { count } = await prisma.walletTx.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WalletTxDeleteManyArgs>(args?: SelectSubset<T, WalletTxDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WalletTxes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WalletTxUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WalletTxes
     * const walletTx = await prisma.walletTx.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WalletTxUpdateManyArgs>(args: SelectSubset<T, WalletTxUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WalletTxes and returns the data updated in the database.
     * @param {WalletTxUpdateManyAndReturnArgs} args - Arguments to update many WalletTxes.
     * @example
     * // Update many WalletTxes
     * const walletTx = await prisma.walletTx.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WalletTxes and only return the `id`
     * const walletTxWithIdOnly = await prisma.walletTx.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WalletTxUpdateManyAndReturnArgs>(args: SelectSubset<T, WalletTxUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WalletTxPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WalletTx.
     * @param {WalletTxUpsertArgs} args - Arguments to update or create a WalletTx.
     * @example
     * // Update or create a WalletTx
     * const walletTx = await prisma.walletTx.upsert({
     *   create: {
     *     // ... data to create a WalletTx
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WalletTx we want to update
     *   }
     * })
     */
    upsert<T extends WalletTxUpsertArgs>(args: SelectSubset<T, WalletTxUpsertArgs<ExtArgs>>): Prisma__WalletTxClient<$Result.GetResult<Prisma.$WalletTxPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WalletTxes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WalletTxCountArgs} args - Arguments to filter WalletTxes to count.
     * @example
     * // Count the number of WalletTxes
     * const count = await prisma.walletTx.count({
     *   where: {
     *     // ... the filter for the WalletTxes we want to count
     *   }
     * })
    **/
    count<T extends WalletTxCountArgs>(
      args?: Subset<T, WalletTxCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WalletTxCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WalletTx.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WalletTxAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WalletTxAggregateArgs>(args: Subset<T, WalletTxAggregateArgs>): Prisma.PrismaPromise<GetWalletTxAggregateType<T>>

    /**
     * Group by WalletTx.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WalletTxGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WalletTxGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WalletTxGroupByArgs['orderBy'] }
        : { orderBy?: WalletTxGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WalletTxGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWalletTxGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WalletTx model
   */
  readonly fields: WalletTxFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WalletTx.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WalletTxClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WalletTx model
   */
  interface WalletTxFieldRefs {
    readonly id: FieldRef<"WalletTx", 'Int'>
    readonly userId: FieldRef<"WalletTx", 'Int'>
    readonly type: FieldRef<"WalletTx", 'String'>
    readonly amount: FieldRef<"WalletTx", 'Int'>
    readonly note: FieldRef<"WalletTx", 'String'>
    readonly createdAt: FieldRef<"WalletTx", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WalletTx findUnique
   */
  export type WalletTxFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletTx
     */
    select?: WalletTxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WalletTx
     */
    omit?: WalletTxOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletTxInclude<ExtArgs> | null
    /**
     * Filter, which WalletTx to fetch.
     */
    where: WalletTxWhereUniqueInput
  }

  /**
   * WalletTx findUniqueOrThrow
   */
  export type WalletTxFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletTx
     */
    select?: WalletTxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WalletTx
     */
    omit?: WalletTxOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletTxInclude<ExtArgs> | null
    /**
     * Filter, which WalletTx to fetch.
     */
    where: WalletTxWhereUniqueInput
  }

  /**
   * WalletTx findFirst
   */
  export type WalletTxFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletTx
     */
    select?: WalletTxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WalletTx
     */
    omit?: WalletTxOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletTxInclude<ExtArgs> | null
    /**
     * Filter, which WalletTx to fetch.
     */
    where?: WalletTxWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WalletTxes to fetch.
     */
    orderBy?: WalletTxOrderByWithRelationInput | WalletTxOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WalletTxes.
     */
    cursor?: WalletTxWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WalletTxes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WalletTxes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WalletTxes.
     */
    distinct?: WalletTxScalarFieldEnum | WalletTxScalarFieldEnum[]
  }

  /**
   * WalletTx findFirstOrThrow
   */
  export type WalletTxFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletTx
     */
    select?: WalletTxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WalletTx
     */
    omit?: WalletTxOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletTxInclude<ExtArgs> | null
    /**
     * Filter, which WalletTx to fetch.
     */
    where?: WalletTxWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WalletTxes to fetch.
     */
    orderBy?: WalletTxOrderByWithRelationInput | WalletTxOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WalletTxes.
     */
    cursor?: WalletTxWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WalletTxes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WalletTxes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WalletTxes.
     */
    distinct?: WalletTxScalarFieldEnum | WalletTxScalarFieldEnum[]
  }

  /**
   * WalletTx findMany
   */
  export type WalletTxFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletTx
     */
    select?: WalletTxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WalletTx
     */
    omit?: WalletTxOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletTxInclude<ExtArgs> | null
    /**
     * Filter, which WalletTxes to fetch.
     */
    where?: WalletTxWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WalletTxes to fetch.
     */
    orderBy?: WalletTxOrderByWithRelationInput | WalletTxOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WalletTxes.
     */
    cursor?: WalletTxWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WalletTxes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WalletTxes.
     */
    skip?: number
    distinct?: WalletTxScalarFieldEnum | WalletTxScalarFieldEnum[]
  }

  /**
   * WalletTx create
   */
  export type WalletTxCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletTx
     */
    select?: WalletTxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WalletTx
     */
    omit?: WalletTxOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletTxInclude<ExtArgs> | null
    /**
     * The data needed to create a WalletTx.
     */
    data: XOR<WalletTxCreateInput, WalletTxUncheckedCreateInput>
  }

  /**
   * WalletTx createMany
   */
  export type WalletTxCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WalletTxes.
     */
    data: WalletTxCreateManyInput | WalletTxCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WalletTx createManyAndReturn
   */
  export type WalletTxCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletTx
     */
    select?: WalletTxSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WalletTx
     */
    omit?: WalletTxOmit<ExtArgs> | null
    /**
     * The data used to create many WalletTxes.
     */
    data: WalletTxCreateManyInput | WalletTxCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletTxIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * WalletTx update
   */
  export type WalletTxUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletTx
     */
    select?: WalletTxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WalletTx
     */
    omit?: WalletTxOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletTxInclude<ExtArgs> | null
    /**
     * The data needed to update a WalletTx.
     */
    data: XOR<WalletTxUpdateInput, WalletTxUncheckedUpdateInput>
    /**
     * Choose, which WalletTx to update.
     */
    where: WalletTxWhereUniqueInput
  }

  /**
   * WalletTx updateMany
   */
  export type WalletTxUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WalletTxes.
     */
    data: XOR<WalletTxUpdateManyMutationInput, WalletTxUncheckedUpdateManyInput>
    /**
     * Filter which WalletTxes to update
     */
    where?: WalletTxWhereInput
    /**
     * Limit how many WalletTxes to update.
     */
    limit?: number
  }

  /**
   * WalletTx updateManyAndReturn
   */
  export type WalletTxUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletTx
     */
    select?: WalletTxSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WalletTx
     */
    omit?: WalletTxOmit<ExtArgs> | null
    /**
     * The data used to update WalletTxes.
     */
    data: XOR<WalletTxUpdateManyMutationInput, WalletTxUncheckedUpdateManyInput>
    /**
     * Filter which WalletTxes to update
     */
    where?: WalletTxWhereInput
    /**
     * Limit how many WalletTxes to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletTxIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * WalletTx upsert
   */
  export type WalletTxUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletTx
     */
    select?: WalletTxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WalletTx
     */
    omit?: WalletTxOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletTxInclude<ExtArgs> | null
    /**
     * The filter to search for the WalletTx to update in case it exists.
     */
    where: WalletTxWhereUniqueInput
    /**
     * In case the WalletTx found by the `where` argument doesn't exist, create a new WalletTx with this data.
     */
    create: XOR<WalletTxCreateInput, WalletTxUncheckedCreateInput>
    /**
     * In case the WalletTx was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WalletTxUpdateInput, WalletTxUncheckedUpdateInput>
  }

  /**
   * WalletTx delete
   */
  export type WalletTxDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletTx
     */
    select?: WalletTxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WalletTx
     */
    omit?: WalletTxOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletTxInclude<ExtArgs> | null
    /**
     * Filter which WalletTx to delete.
     */
    where: WalletTxWhereUniqueInput
  }

  /**
   * WalletTx deleteMany
   */
  export type WalletTxDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WalletTxes to delete
     */
    where?: WalletTxWhereInput
    /**
     * Limit how many WalletTxes to delete.
     */
    limit?: number
  }

  /**
   * WalletTx without action
   */
  export type WalletTxDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletTx
     */
    select?: WalletTxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WalletTx
     */
    omit?: WalletTxOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletTxInclude<ExtArgs> | null
  }


  /**
   * Model Tutorial
   */

  export type AggregateTutorial = {
    _count: TutorialCountAggregateOutputType | null
    _avg: TutorialAvgAggregateOutputType | null
    _sum: TutorialSumAggregateOutputType | null
    _min: TutorialMinAggregateOutputType | null
    _max: TutorialMaxAggregateOutputType | null
  }

  export type TutorialAvgAggregateOutputType = {
    id: number | null
    sort: number | null
  }

  export type TutorialSumAggregateOutputType = {
    id: number | null
    sort: number | null
  }

  export type TutorialMinAggregateOutputType = {
    id: number | null
    name: string | null
    description: string | null
    image: string | null
    videoUrl: string | null
    downloads: string | null
    sort: number | null
  }

  export type TutorialMaxAggregateOutputType = {
    id: number | null
    name: string | null
    description: string | null
    image: string | null
    videoUrl: string | null
    downloads: string | null
    sort: number | null
  }

  export type TutorialCountAggregateOutputType = {
    id: number
    name: number
    description: number
    image: number
    videoUrl: number
    downloads: number
    sort: number
    _all: number
  }


  export type TutorialAvgAggregateInputType = {
    id?: true
    sort?: true
  }

  export type TutorialSumAggregateInputType = {
    id?: true
    sort?: true
  }

  export type TutorialMinAggregateInputType = {
    id?: true
    name?: true
    description?: true
    image?: true
    videoUrl?: true
    downloads?: true
    sort?: true
  }

  export type TutorialMaxAggregateInputType = {
    id?: true
    name?: true
    description?: true
    image?: true
    videoUrl?: true
    downloads?: true
    sort?: true
  }

  export type TutorialCountAggregateInputType = {
    id?: true
    name?: true
    description?: true
    image?: true
    videoUrl?: true
    downloads?: true
    sort?: true
    _all?: true
  }

  export type TutorialAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Tutorial to aggregate.
     */
    where?: TutorialWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tutorials to fetch.
     */
    orderBy?: TutorialOrderByWithRelationInput | TutorialOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TutorialWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tutorials from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tutorials.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Tutorials
    **/
    _count?: true | TutorialCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TutorialAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TutorialSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TutorialMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TutorialMaxAggregateInputType
  }

  export type GetTutorialAggregateType<T extends TutorialAggregateArgs> = {
        [P in keyof T & keyof AggregateTutorial]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTutorial[P]>
      : GetScalarType<T[P], AggregateTutorial[P]>
  }




  export type TutorialGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TutorialWhereInput
    orderBy?: TutorialOrderByWithAggregationInput | TutorialOrderByWithAggregationInput[]
    by: TutorialScalarFieldEnum[] | TutorialScalarFieldEnum
    having?: TutorialScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TutorialCountAggregateInputType | true
    _avg?: TutorialAvgAggregateInputType
    _sum?: TutorialSumAggregateInputType
    _min?: TutorialMinAggregateInputType
    _max?: TutorialMaxAggregateInputType
  }

  export type TutorialGroupByOutputType = {
    id: number
    name: string
    description: string
    image: string
    videoUrl: string
    downloads: string
    sort: number
    _count: TutorialCountAggregateOutputType | null
    _avg: TutorialAvgAggregateOutputType | null
    _sum: TutorialSumAggregateOutputType | null
    _min: TutorialMinAggregateOutputType | null
    _max: TutorialMaxAggregateOutputType | null
  }

  type GetTutorialGroupByPayload<T extends TutorialGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TutorialGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TutorialGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TutorialGroupByOutputType[P]>
            : GetScalarType<T[P], TutorialGroupByOutputType[P]>
        }
      >
    >


  export type TutorialSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    image?: boolean
    videoUrl?: boolean
    downloads?: boolean
    sort?: boolean
  }, ExtArgs["result"]["tutorial"]>

  export type TutorialSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    image?: boolean
    videoUrl?: boolean
    downloads?: boolean
    sort?: boolean
  }, ExtArgs["result"]["tutorial"]>

  export type TutorialSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    image?: boolean
    videoUrl?: boolean
    downloads?: boolean
    sort?: boolean
  }, ExtArgs["result"]["tutorial"]>

  export type TutorialSelectScalar = {
    id?: boolean
    name?: boolean
    description?: boolean
    image?: boolean
    videoUrl?: boolean
    downloads?: boolean
    sort?: boolean
  }

  export type TutorialOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "description" | "image" | "videoUrl" | "downloads" | "sort", ExtArgs["result"]["tutorial"]>

  export type $TutorialPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Tutorial"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      description: string
      image: string
      videoUrl: string
      downloads: string
      sort: number
    }, ExtArgs["result"]["tutorial"]>
    composites: {}
  }

  type TutorialGetPayload<S extends boolean | null | undefined | TutorialDefaultArgs> = $Result.GetResult<Prisma.$TutorialPayload, S>

  type TutorialCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TutorialFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TutorialCountAggregateInputType | true
    }

  export interface TutorialDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Tutorial'], meta: { name: 'Tutorial' } }
    /**
     * Find zero or one Tutorial that matches the filter.
     * @param {TutorialFindUniqueArgs} args - Arguments to find a Tutorial
     * @example
     * // Get one Tutorial
     * const tutorial = await prisma.tutorial.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TutorialFindUniqueArgs>(args: SelectSubset<T, TutorialFindUniqueArgs<ExtArgs>>): Prisma__TutorialClient<$Result.GetResult<Prisma.$TutorialPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Tutorial that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TutorialFindUniqueOrThrowArgs} args - Arguments to find a Tutorial
     * @example
     * // Get one Tutorial
     * const tutorial = await prisma.tutorial.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TutorialFindUniqueOrThrowArgs>(args: SelectSubset<T, TutorialFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TutorialClient<$Result.GetResult<Prisma.$TutorialPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Tutorial that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TutorialFindFirstArgs} args - Arguments to find a Tutorial
     * @example
     * // Get one Tutorial
     * const tutorial = await prisma.tutorial.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TutorialFindFirstArgs>(args?: SelectSubset<T, TutorialFindFirstArgs<ExtArgs>>): Prisma__TutorialClient<$Result.GetResult<Prisma.$TutorialPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Tutorial that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TutorialFindFirstOrThrowArgs} args - Arguments to find a Tutorial
     * @example
     * // Get one Tutorial
     * const tutorial = await prisma.tutorial.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TutorialFindFirstOrThrowArgs>(args?: SelectSubset<T, TutorialFindFirstOrThrowArgs<ExtArgs>>): Prisma__TutorialClient<$Result.GetResult<Prisma.$TutorialPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Tutorials that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TutorialFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Tutorials
     * const tutorials = await prisma.tutorial.findMany()
     * 
     * // Get first 10 Tutorials
     * const tutorials = await prisma.tutorial.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const tutorialWithIdOnly = await prisma.tutorial.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TutorialFindManyArgs>(args?: SelectSubset<T, TutorialFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TutorialPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Tutorial.
     * @param {TutorialCreateArgs} args - Arguments to create a Tutorial.
     * @example
     * // Create one Tutorial
     * const Tutorial = await prisma.tutorial.create({
     *   data: {
     *     // ... data to create a Tutorial
     *   }
     * })
     * 
     */
    create<T extends TutorialCreateArgs>(args: SelectSubset<T, TutorialCreateArgs<ExtArgs>>): Prisma__TutorialClient<$Result.GetResult<Prisma.$TutorialPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Tutorials.
     * @param {TutorialCreateManyArgs} args - Arguments to create many Tutorials.
     * @example
     * // Create many Tutorials
     * const tutorial = await prisma.tutorial.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TutorialCreateManyArgs>(args?: SelectSubset<T, TutorialCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Tutorials and returns the data saved in the database.
     * @param {TutorialCreateManyAndReturnArgs} args - Arguments to create many Tutorials.
     * @example
     * // Create many Tutorials
     * const tutorial = await prisma.tutorial.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Tutorials and only return the `id`
     * const tutorialWithIdOnly = await prisma.tutorial.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TutorialCreateManyAndReturnArgs>(args?: SelectSubset<T, TutorialCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TutorialPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Tutorial.
     * @param {TutorialDeleteArgs} args - Arguments to delete one Tutorial.
     * @example
     * // Delete one Tutorial
     * const Tutorial = await prisma.tutorial.delete({
     *   where: {
     *     // ... filter to delete one Tutorial
     *   }
     * })
     * 
     */
    delete<T extends TutorialDeleteArgs>(args: SelectSubset<T, TutorialDeleteArgs<ExtArgs>>): Prisma__TutorialClient<$Result.GetResult<Prisma.$TutorialPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Tutorial.
     * @param {TutorialUpdateArgs} args - Arguments to update one Tutorial.
     * @example
     * // Update one Tutorial
     * const tutorial = await prisma.tutorial.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TutorialUpdateArgs>(args: SelectSubset<T, TutorialUpdateArgs<ExtArgs>>): Prisma__TutorialClient<$Result.GetResult<Prisma.$TutorialPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Tutorials.
     * @param {TutorialDeleteManyArgs} args - Arguments to filter Tutorials to delete.
     * @example
     * // Delete a few Tutorials
     * const { count } = await prisma.tutorial.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TutorialDeleteManyArgs>(args?: SelectSubset<T, TutorialDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Tutorials.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TutorialUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Tutorials
     * const tutorial = await prisma.tutorial.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TutorialUpdateManyArgs>(args: SelectSubset<T, TutorialUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Tutorials and returns the data updated in the database.
     * @param {TutorialUpdateManyAndReturnArgs} args - Arguments to update many Tutorials.
     * @example
     * // Update many Tutorials
     * const tutorial = await prisma.tutorial.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Tutorials and only return the `id`
     * const tutorialWithIdOnly = await prisma.tutorial.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TutorialUpdateManyAndReturnArgs>(args: SelectSubset<T, TutorialUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TutorialPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Tutorial.
     * @param {TutorialUpsertArgs} args - Arguments to update or create a Tutorial.
     * @example
     * // Update or create a Tutorial
     * const tutorial = await prisma.tutorial.upsert({
     *   create: {
     *     // ... data to create a Tutorial
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Tutorial we want to update
     *   }
     * })
     */
    upsert<T extends TutorialUpsertArgs>(args: SelectSubset<T, TutorialUpsertArgs<ExtArgs>>): Prisma__TutorialClient<$Result.GetResult<Prisma.$TutorialPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Tutorials.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TutorialCountArgs} args - Arguments to filter Tutorials to count.
     * @example
     * // Count the number of Tutorials
     * const count = await prisma.tutorial.count({
     *   where: {
     *     // ... the filter for the Tutorials we want to count
     *   }
     * })
    **/
    count<T extends TutorialCountArgs>(
      args?: Subset<T, TutorialCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TutorialCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Tutorial.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TutorialAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TutorialAggregateArgs>(args: Subset<T, TutorialAggregateArgs>): Prisma.PrismaPromise<GetTutorialAggregateType<T>>

    /**
     * Group by Tutorial.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TutorialGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TutorialGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TutorialGroupByArgs['orderBy'] }
        : { orderBy?: TutorialGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TutorialGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTutorialGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Tutorial model
   */
  readonly fields: TutorialFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Tutorial.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TutorialClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Tutorial model
   */
  interface TutorialFieldRefs {
    readonly id: FieldRef<"Tutorial", 'Int'>
    readonly name: FieldRef<"Tutorial", 'String'>
    readonly description: FieldRef<"Tutorial", 'String'>
    readonly image: FieldRef<"Tutorial", 'String'>
    readonly videoUrl: FieldRef<"Tutorial", 'String'>
    readonly downloads: FieldRef<"Tutorial", 'String'>
    readonly sort: FieldRef<"Tutorial", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Tutorial findUnique
   */
  export type TutorialFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tutorial
     */
    select?: TutorialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Tutorial
     */
    omit?: TutorialOmit<ExtArgs> | null
    /**
     * Filter, which Tutorial to fetch.
     */
    where: TutorialWhereUniqueInput
  }

  /**
   * Tutorial findUniqueOrThrow
   */
  export type TutorialFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tutorial
     */
    select?: TutorialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Tutorial
     */
    omit?: TutorialOmit<ExtArgs> | null
    /**
     * Filter, which Tutorial to fetch.
     */
    where: TutorialWhereUniqueInput
  }

  /**
   * Tutorial findFirst
   */
  export type TutorialFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tutorial
     */
    select?: TutorialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Tutorial
     */
    omit?: TutorialOmit<ExtArgs> | null
    /**
     * Filter, which Tutorial to fetch.
     */
    where?: TutorialWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tutorials to fetch.
     */
    orderBy?: TutorialOrderByWithRelationInput | TutorialOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Tutorials.
     */
    cursor?: TutorialWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tutorials from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tutorials.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Tutorials.
     */
    distinct?: TutorialScalarFieldEnum | TutorialScalarFieldEnum[]
  }

  /**
   * Tutorial findFirstOrThrow
   */
  export type TutorialFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tutorial
     */
    select?: TutorialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Tutorial
     */
    omit?: TutorialOmit<ExtArgs> | null
    /**
     * Filter, which Tutorial to fetch.
     */
    where?: TutorialWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tutorials to fetch.
     */
    orderBy?: TutorialOrderByWithRelationInput | TutorialOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Tutorials.
     */
    cursor?: TutorialWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tutorials from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tutorials.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Tutorials.
     */
    distinct?: TutorialScalarFieldEnum | TutorialScalarFieldEnum[]
  }

  /**
   * Tutorial findMany
   */
  export type TutorialFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tutorial
     */
    select?: TutorialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Tutorial
     */
    omit?: TutorialOmit<ExtArgs> | null
    /**
     * Filter, which Tutorials to fetch.
     */
    where?: TutorialWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tutorials to fetch.
     */
    orderBy?: TutorialOrderByWithRelationInput | TutorialOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Tutorials.
     */
    cursor?: TutorialWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tutorials from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tutorials.
     */
    skip?: number
    distinct?: TutorialScalarFieldEnum | TutorialScalarFieldEnum[]
  }

  /**
   * Tutorial create
   */
  export type TutorialCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tutorial
     */
    select?: TutorialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Tutorial
     */
    omit?: TutorialOmit<ExtArgs> | null
    /**
     * The data needed to create a Tutorial.
     */
    data: XOR<TutorialCreateInput, TutorialUncheckedCreateInput>
  }

  /**
   * Tutorial createMany
   */
  export type TutorialCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Tutorials.
     */
    data: TutorialCreateManyInput | TutorialCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Tutorial createManyAndReturn
   */
  export type TutorialCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tutorial
     */
    select?: TutorialSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Tutorial
     */
    omit?: TutorialOmit<ExtArgs> | null
    /**
     * The data used to create many Tutorials.
     */
    data: TutorialCreateManyInput | TutorialCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Tutorial update
   */
  export type TutorialUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tutorial
     */
    select?: TutorialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Tutorial
     */
    omit?: TutorialOmit<ExtArgs> | null
    /**
     * The data needed to update a Tutorial.
     */
    data: XOR<TutorialUpdateInput, TutorialUncheckedUpdateInput>
    /**
     * Choose, which Tutorial to update.
     */
    where: TutorialWhereUniqueInput
  }

  /**
   * Tutorial updateMany
   */
  export type TutorialUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Tutorials.
     */
    data: XOR<TutorialUpdateManyMutationInput, TutorialUncheckedUpdateManyInput>
    /**
     * Filter which Tutorials to update
     */
    where?: TutorialWhereInput
    /**
     * Limit how many Tutorials to update.
     */
    limit?: number
  }

  /**
   * Tutorial updateManyAndReturn
   */
  export type TutorialUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tutorial
     */
    select?: TutorialSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Tutorial
     */
    omit?: TutorialOmit<ExtArgs> | null
    /**
     * The data used to update Tutorials.
     */
    data: XOR<TutorialUpdateManyMutationInput, TutorialUncheckedUpdateManyInput>
    /**
     * Filter which Tutorials to update
     */
    where?: TutorialWhereInput
    /**
     * Limit how many Tutorials to update.
     */
    limit?: number
  }

  /**
   * Tutorial upsert
   */
  export type TutorialUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tutorial
     */
    select?: TutorialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Tutorial
     */
    omit?: TutorialOmit<ExtArgs> | null
    /**
     * The filter to search for the Tutorial to update in case it exists.
     */
    where: TutorialWhereUniqueInput
    /**
     * In case the Tutorial found by the `where` argument doesn't exist, create a new Tutorial with this data.
     */
    create: XOR<TutorialCreateInput, TutorialUncheckedCreateInput>
    /**
     * In case the Tutorial was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TutorialUpdateInput, TutorialUncheckedUpdateInput>
  }

  /**
   * Tutorial delete
   */
  export type TutorialDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tutorial
     */
    select?: TutorialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Tutorial
     */
    omit?: TutorialOmit<ExtArgs> | null
    /**
     * Filter which Tutorial to delete.
     */
    where: TutorialWhereUniqueInput
  }

  /**
   * Tutorial deleteMany
   */
  export type TutorialDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Tutorials to delete
     */
    where?: TutorialWhereInput
    /**
     * Limit how many Tutorials to delete.
     */
    limit?: number
  }

  /**
   * Tutorial without action
   */
  export type TutorialDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tutorial
     */
    select?: TutorialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Tutorial
     */
    omit?: TutorialOmit<ExtArgs> | null
  }


  /**
   * Model TopBuyer
   */

  export type AggregateTopBuyer = {
    _count: TopBuyerCountAggregateOutputType | null
    _avg: TopBuyerAvgAggregateOutputType | null
    _sum: TopBuyerSumAggregateOutputType | null
    _min: TopBuyerMinAggregateOutputType | null
    _max: TopBuyerMaxAggregateOutputType | null
  }

  export type TopBuyerAvgAggregateOutputType = {
    id: number | null
    orders: number | null
    spent: number | null
    sort: number | null
  }

  export type TopBuyerSumAggregateOutputType = {
    id: number | null
    orders: number | null
    spent: number | null
    sort: number | null
  }

  export type TopBuyerMinAggregateOutputType = {
    id: number | null
    name: string | null
    orders: number | null
    spent: number | null
    sort: number | null
  }

  export type TopBuyerMaxAggregateOutputType = {
    id: number | null
    name: string | null
    orders: number | null
    spent: number | null
    sort: number | null
  }

  export type TopBuyerCountAggregateOutputType = {
    id: number
    name: number
    orders: number
    spent: number
    sort: number
    _all: number
  }


  export type TopBuyerAvgAggregateInputType = {
    id?: true
    orders?: true
    spent?: true
    sort?: true
  }

  export type TopBuyerSumAggregateInputType = {
    id?: true
    orders?: true
    spent?: true
    sort?: true
  }

  export type TopBuyerMinAggregateInputType = {
    id?: true
    name?: true
    orders?: true
    spent?: true
    sort?: true
  }

  export type TopBuyerMaxAggregateInputType = {
    id?: true
    name?: true
    orders?: true
    spent?: true
    sort?: true
  }

  export type TopBuyerCountAggregateInputType = {
    id?: true
    name?: true
    orders?: true
    spent?: true
    sort?: true
    _all?: true
  }

  export type TopBuyerAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TopBuyer to aggregate.
     */
    where?: TopBuyerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TopBuyers to fetch.
     */
    orderBy?: TopBuyerOrderByWithRelationInput | TopBuyerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TopBuyerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TopBuyers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TopBuyers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TopBuyers
    **/
    _count?: true | TopBuyerCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TopBuyerAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TopBuyerSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TopBuyerMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TopBuyerMaxAggregateInputType
  }

  export type GetTopBuyerAggregateType<T extends TopBuyerAggregateArgs> = {
        [P in keyof T & keyof AggregateTopBuyer]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTopBuyer[P]>
      : GetScalarType<T[P], AggregateTopBuyer[P]>
  }




  export type TopBuyerGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TopBuyerWhereInput
    orderBy?: TopBuyerOrderByWithAggregationInput | TopBuyerOrderByWithAggregationInput[]
    by: TopBuyerScalarFieldEnum[] | TopBuyerScalarFieldEnum
    having?: TopBuyerScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TopBuyerCountAggregateInputType | true
    _avg?: TopBuyerAvgAggregateInputType
    _sum?: TopBuyerSumAggregateInputType
    _min?: TopBuyerMinAggregateInputType
    _max?: TopBuyerMaxAggregateInputType
  }

  export type TopBuyerGroupByOutputType = {
    id: number
    name: string
    orders: number
    spent: number
    sort: number
    _count: TopBuyerCountAggregateOutputType | null
    _avg: TopBuyerAvgAggregateOutputType | null
    _sum: TopBuyerSumAggregateOutputType | null
    _min: TopBuyerMinAggregateOutputType | null
    _max: TopBuyerMaxAggregateOutputType | null
  }

  type GetTopBuyerGroupByPayload<T extends TopBuyerGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TopBuyerGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TopBuyerGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TopBuyerGroupByOutputType[P]>
            : GetScalarType<T[P], TopBuyerGroupByOutputType[P]>
        }
      >
    >


  export type TopBuyerSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    orders?: boolean
    spent?: boolean
    sort?: boolean
  }, ExtArgs["result"]["topBuyer"]>

  export type TopBuyerSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    orders?: boolean
    spent?: boolean
    sort?: boolean
  }, ExtArgs["result"]["topBuyer"]>

  export type TopBuyerSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    orders?: boolean
    spent?: boolean
    sort?: boolean
  }, ExtArgs["result"]["topBuyer"]>

  export type TopBuyerSelectScalar = {
    id?: boolean
    name?: boolean
    orders?: boolean
    spent?: boolean
    sort?: boolean
  }

  export type TopBuyerOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "orders" | "spent" | "sort", ExtArgs["result"]["topBuyer"]>

  export type $TopBuyerPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TopBuyer"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      orders: number
      spent: number
      sort: number
    }, ExtArgs["result"]["topBuyer"]>
    composites: {}
  }

  type TopBuyerGetPayload<S extends boolean | null | undefined | TopBuyerDefaultArgs> = $Result.GetResult<Prisma.$TopBuyerPayload, S>

  type TopBuyerCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TopBuyerFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TopBuyerCountAggregateInputType | true
    }

  export interface TopBuyerDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TopBuyer'], meta: { name: 'TopBuyer' } }
    /**
     * Find zero or one TopBuyer that matches the filter.
     * @param {TopBuyerFindUniqueArgs} args - Arguments to find a TopBuyer
     * @example
     * // Get one TopBuyer
     * const topBuyer = await prisma.topBuyer.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TopBuyerFindUniqueArgs>(args: SelectSubset<T, TopBuyerFindUniqueArgs<ExtArgs>>): Prisma__TopBuyerClient<$Result.GetResult<Prisma.$TopBuyerPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one TopBuyer that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TopBuyerFindUniqueOrThrowArgs} args - Arguments to find a TopBuyer
     * @example
     * // Get one TopBuyer
     * const topBuyer = await prisma.topBuyer.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TopBuyerFindUniqueOrThrowArgs>(args: SelectSubset<T, TopBuyerFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TopBuyerClient<$Result.GetResult<Prisma.$TopBuyerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TopBuyer that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TopBuyerFindFirstArgs} args - Arguments to find a TopBuyer
     * @example
     * // Get one TopBuyer
     * const topBuyer = await prisma.topBuyer.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TopBuyerFindFirstArgs>(args?: SelectSubset<T, TopBuyerFindFirstArgs<ExtArgs>>): Prisma__TopBuyerClient<$Result.GetResult<Prisma.$TopBuyerPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TopBuyer that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TopBuyerFindFirstOrThrowArgs} args - Arguments to find a TopBuyer
     * @example
     * // Get one TopBuyer
     * const topBuyer = await prisma.topBuyer.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TopBuyerFindFirstOrThrowArgs>(args?: SelectSubset<T, TopBuyerFindFirstOrThrowArgs<ExtArgs>>): Prisma__TopBuyerClient<$Result.GetResult<Prisma.$TopBuyerPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more TopBuyers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TopBuyerFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TopBuyers
     * const topBuyers = await prisma.topBuyer.findMany()
     * 
     * // Get first 10 TopBuyers
     * const topBuyers = await prisma.topBuyer.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const topBuyerWithIdOnly = await prisma.topBuyer.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TopBuyerFindManyArgs>(args?: SelectSubset<T, TopBuyerFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TopBuyerPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a TopBuyer.
     * @param {TopBuyerCreateArgs} args - Arguments to create a TopBuyer.
     * @example
     * // Create one TopBuyer
     * const TopBuyer = await prisma.topBuyer.create({
     *   data: {
     *     // ... data to create a TopBuyer
     *   }
     * })
     * 
     */
    create<T extends TopBuyerCreateArgs>(args: SelectSubset<T, TopBuyerCreateArgs<ExtArgs>>): Prisma__TopBuyerClient<$Result.GetResult<Prisma.$TopBuyerPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many TopBuyers.
     * @param {TopBuyerCreateManyArgs} args - Arguments to create many TopBuyers.
     * @example
     * // Create many TopBuyers
     * const topBuyer = await prisma.topBuyer.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TopBuyerCreateManyArgs>(args?: SelectSubset<T, TopBuyerCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TopBuyers and returns the data saved in the database.
     * @param {TopBuyerCreateManyAndReturnArgs} args - Arguments to create many TopBuyers.
     * @example
     * // Create many TopBuyers
     * const topBuyer = await prisma.topBuyer.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TopBuyers and only return the `id`
     * const topBuyerWithIdOnly = await prisma.topBuyer.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TopBuyerCreateManyAndReturnArgs>(args?: SelectSubset<T, TopBuyerCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TopBuyerPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a TopBuyer.
     * @param {TopBuyerDeleteArgs} args - Arguments to delete one TopBuyer.
     * @example
     * // Delete one TopBuyer
     * const TopBuyer = await prisma.topBuyer.delete({
     *   where: {
     *     // ... filter to delete one TopBuyer
     *   }
     * })
     * 
     */
    delete<T extends TopBuyerDeleteArgs>(args: SelectSubset<T, TopBuyerDeleteArgs<ExtArgs>>): Prisma__TopBuyerClient<$Result.GetResult<Prisma.$TopBuyerPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one TopBuyer.
     * @param {TopBuyerUpdateArgs} args - Arguments to update one TopBuyer.
     * @example
     * // Update one TopBuyer
     * const topBuyer = await prisma.topBuyer.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TopBuyerUpdateArgs>(args: SelectSubset<T, TopBuyerUpdateArgs<ExtArgs>>): Prisma__TopBuyerClient<$Result.GetResult<Prisma.$TopBuyerPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more TopBuyers.
     * @param {TopBuyerDeleteManyArgs} args - Arguments to filter TopBuyers to delete.
     * @example
     * // Delete a few TopBuyers
     * const { count } = await prisma.topBuyer.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TopBuyerDeleteManyArgs>(args?: SelectSubset<T, TopBuyerDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TopBuyers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TopBuyerUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TopBuyers
     * const topBuyer = await prisma.topBuyer.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TopBuyerUpdateManyArgs>(args: SelectSubset<T, TopBuyerUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TopBuyers and returns the data updated in the database.
     * @param {TopBuyerUpdateManyAndReturnArgs} args - Arguments to update many TopBuyers.
     * @example
     * // Update many TopBuyers
     * const topBuyer = await prisma.topBuyer.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more TopBuyers and only return the `id`
     * const topBuyerWithIdOnly = await prisma.topBuyer.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TopBuyerUpdateManyAndReturnArgs>(args: SelectSubset<T, TopBuyerUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TopBuyerPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one TopBuyer.
     * @param {TopBuyerUpsertArgs} args - Arguments to update or create a TopBuyer.
     * @example
     * // Update or create a TopBuyer
     * const topBuyer = await prisma.topBuyer.upsert({
     *   create: {
     *     // ... data to create a TopBuyer
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TopBuyer we want to update
     *   }
     * })
     */
    upsert<T extends TopBuyerUpsertArgs>(args: SelectSubset<T, TopBuyerUpsertArgs<ExtArgs>>): Prisma__TopBuyerClient<$Result.GetResult<Prisma.$TopBuyerPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of TopBuyers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TopBuyerCountArgs} args - Arguments to filter TopBuyers to count.
     * @example
     * // Count the number of TopBuyers
     * const count = await prisma.topBuyer.count({
     *   where: {
     *     // ... the filter for the TopBuyers we want to count
     *   }
     * })
    **/
    count<T extends TopBuyerCountArgs>(
      args?: Subset<T, TopBuyerCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TopBuyerCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TopBuyer.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TopBuyerAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TopBuyerAggregateArgs>(args: Subset<T, TopBuyerAggregateArgs>): Prisma.PrismaPromise<GetTopBuyerAggregateType<T>>

    /**
     * Group by TopBuyer.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TopBuyerGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TopBuyerGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TopBuyerGroupByArgs['orderBy'] }
        : { orderBy?: TopBuyerGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TopBuyerGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTopBuyerGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TopBuyer model
   */
  readonly fields: TopBuyerFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TopBuyer.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TopBuyerClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the TopBuyer model
   */
  interface TopBuyerFieldRefs {
    readonly id: FieldRef<"TopBuyer", 'Int'>
    readonly name: FieldRef<"TopBuyer", 'String'>
    readonly orders: FieldRef<"TopBuyer", 'Int'>
    readonly spent: FieldRef<"TopBuyer", 'Int'>
    readonly sort: FieldRef<"TopBuyer", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * TopBuyer findUnique
   */
  export type TopBuyerFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TopBuyer
     */
    select?: TopBuyerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TopBuyer
     */
    omit?: TopBuyerOmit<ExtArgs> | null
    /**
     * Filter, which TopBuyer to fetch.
     */
    where: TopBuyerWhereUniqueInput
  }

  /**
   * TopBuyer findUniqueOrThrow
   */
  export type TopBuyerFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TopBuyer
     */
    select?: TopBuyerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TopBuyer
     */
    omit?: TopBuyerOmit<ExtArgs> | null
    /**
     * Filter, which TopBuyer to fetch.
     */
    where: TopBuyerWhereUniqueInput
  }

  /**
   * TopBuyer findFirst
   */
  export type TopBuyerFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TopBuyer
     */
    select?: TopBuyerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TopBuyer
     */
    omit?: TopBuyerOmit<ExtArgs> | null
    /**
     * Filter, which TopBuyer to fetch.
     */
    where?: TopBuyerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TopBuyers to fetch.
     */
    orderBy?: TopBuyerOrderByWithRelationInput | TopBuyerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TopBuyers.
     */
    cursor?: TopBuyerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TopBuyers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TopBuyers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TopBuyers.
     */
    distinct?: TopBuyerScalarFieldEnum | TopBuyerScalarFieldEnum[]
  }

  /**
   * TopBuyer findFirstOrThrow
   */
  export type TopBuyerFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TopBuyer
     */
    select?: TopBuyerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TopBuyer
     */
    omit?: TopBuyerOmit<ExtArgs> | null
    /**
     * Filter, which TopBuyer to fetch.
     */
    where?: TopBuyerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TopBuyers to fetch.
     */
    orderBy?: TopBuyerOrderByWithRelationInput | TopBuyerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TopBuyers.
     */
    cursor?: TopBuyerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TopBuyers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TopBuyers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TopBuyers.
     */
    distinct?: TopBuyerScalarFieldEnum | TopBuyerScalarFieldEnum[]
  }

  /**
   * TopBuyer findMany
   */
  export type TopBuyerFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TopBuyer
     */
    select?: TopBuyerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TopBuyer
     */
    omit?: TopBuyerOmit<ExtArgs> | null
    /**
     * Filter, which TopBuyers to fetch.
     */
    where?: TopBuyerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TopBuyers to fetch.
     */
    orderBy?: TopBuyerOrderByWithRelationInput | TopBuyerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TopBuyers.
     */
    cursor?: TopBuyerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TopBuyers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TopBuyers.
     */
    skip?: number
    distinct?: TopBuyerScalarFieldEnum | TopBuyerScalarFieldEnum[]
  }

  /**
   * TopBuyer create
   */
  export type TopBuyerCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TopBuyer
     */
    select?: TopBuyerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TopBuyer
     */
    omit?: TopBuyerOmit<ExtArgs> | null
    /**
     * The data needed to create a TopBuyer.
     */
    data: XOR<TopBuyerCreateInput, TopBuyerUncheckedCreateInput>
  }

  /**
   * TopBuyer createMany
   */
  export type TopBuyerCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TopBuyers.
     */
    data: TopBuyerCreateManyInput | TopBuyerCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TopBuyer createManyAndReturn
   */
  export type TopBuyerCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TopBuyer
     */
    select?: TopBuyerSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TopBuyer
     */
    omit?: TopBuyerOmit<ExtArgs> | null
    /**
     * The data used to create many TopBuyers.
     */
    data: TopBuyerCreateManyInput | TopBuyerCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TopBuyer update
   */
  export type TopBuyerUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TopBuyer
     */
    select?: TopBuyerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TopBuyer
     */
    omit?: TopBuyerOmit<ExtArgs> | null
    /**
     * The data needed to update a TopBuyer.
     */
    data: XOR<TopBuyerUpdateInput, TopBuyerUncheckedUpdateInput>
    /**
     * Choose, which TopBuyer to update.
     */
    where: TopBuyerWhereUniqueInput
  }

  /**
   * TopBuyer updateMany
   */
  export type TopBuyerUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TopBuyers.
     */
    data: XOR<TopBuyerUpdateManyMutationInput, TopBuyerUncheckedUpdateManyInput>
    /**
     * Filter which TopBuyers to update
     */
    where?: TopBuyerWhereInput
    /**
     * Limit how many TopBuyers to update.
     */
    limit?: number
  }

  /**
   * TopBuyer updateManyAndReturn
   */
  export type TopBuyerUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TopBuyer
     */
    select?: TopBuyerSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TopBuyer
     */
    omit?: TopBuyerOmit<ExtArgs> | null
    /**
     * The data used to update TopBuyers.
     */
    data: XOR<TopBuyerUpdateManyMutationInput, TopBuyerUncheckedUpdateManyInput>
    /**
     * Filter which TopBuyers to update
     */
    where?: TopBuyerWhereInput
    /**
     * Limit how many TopBuyers to update.
     */
    limit?: number
  }

  /**
   * TopBuyer upsert
   */
  export type TopBuyerUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TopBuyer
     */
    select?: TopBuyerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TopBuyer
     */
    omit?: TopBuyerOmit<ExtArgs> | null
    /**
     * The filter to search for the TopBuyer to update in case it exists.
     */
    where: TopBuyerWhereUniqueInput
    /**
     * In case the TopBuyer found by the `where` argument doesn't exist, create a new TopBuyer with this data.
     */
    create: XOR<TopBuyerCreateInput, TopBuyerUncheckedCreateInput>
    /**
     * In case the TopBuyer was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TopBuyerUpdateInput, TopBuyerUncheckedUpdateInput>
  }

  /**
   * TopBuyer delete
   */
  export type TopBuyerDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TopBuyer
     */
    select?: TopBuyerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TopBuyer
     */
    omit?: TopBuyerOmit<ExtArgs> | null
    /**
     * Filter which TopBuyer to delete.
     */
    where: TopBuyerWhereUniqueInput
  }

  /**
   * TopBuyer deleteMany
   */
  export type TopBuyerDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TopBuyers to delete
     */
    where?: TopBuyerWhereInput
    /**
     * Limit how many TopBuyers to delete.
     */
    limit?: number
  }

  /**
   * TopBuyer without action
   */
  export type TopBuyerDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TopBuyer
     */
    select?: TopBuyerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TopBuyer
     */
    omit?: TopBuyerOmit<ExtArgs> | null
  }


  /**
   * Model Setting
   */

  export type AggregateSetting = {
    _count: SettingCountAggregateOutputType | null
    _min: SettingMinAggregateOutputType | null
    _max: SettingMaxAggregateOutputType | null
  }

  export type SettingMinAggregateOutputType = {
    key: string | null
    value: string | null
  }

  export type SettingMaxAggregateOutputType = {
    key: string | null
    value: string | null
  }

  export type SettingCountAggregateOutputType = {
    key: number
    value: number
    _all: number
  }


  export type SettingMinAggregateInputType = {
    key?: true
    value?: true
  }

  export type SettingMaxAggregateInputType = {
    key?: true
    value?: true
  }

  export type SettingCountAggregateInputType = {
    key?: true
    value?: true
    _all?: true
  }

  export type SettingAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Setting to aggregate.
     */
    where?: SettingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Settings to fetch.
     */
    orderBy?: SettingOrderByWithRelationInput | SettingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SettingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Settings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Settings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Settings
    **/
    _count?: true | SettingCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SettingMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SettingMaxAggregateInputType
  }

  export type GetSettingAggregateType<T extends SettingAggregateArgs> = {
        [P in keyof T & keyof AggregateSetting]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSetting[P]>
      : GetScalarType<T[P], AggregateSetting[P]>
  }




  export type SettingGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SettingWhereInput
    orderBy?: SettingOrderByWithAggregationInput | SettingOrderByWithAggregationInput[]
    by: SettingScalarFieldEnum[] | SettingScalarFieldEnum
    having?: SettingScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SettingCountAggregateInputType | true
    _min?: SettingMinAggregateInputType
    _max?: SettingMaxAggregateInputType
  }

  export type SettingGroupByOutputType = {
    key: string
    value: string
    _count: SettingCountAggregateOutputType | null
    _min: SettingMinAggregateOutputType | null
    _max: SettingMaxAggregateOutputType | null
  }

  type GetSettingGroupByPayload<T extends SettingGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SettingGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SettingGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SettingGroupByOutputType[P]>
            : GetScalarType<T[P], SettingGroupByOutputType[P]>
        }
      >
    >


  export type SettingSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    key?: boolean
    value?: boolean
  }, ExtArgs["result"]["setting"]>

  export type SettingSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    key?: boolean
    value?: boolean
  }, ExtArgs["result"]["setting"]>

  export type SettingSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    key?: boolean
    value?: boolean
  }, ExtArgs["result"]["setting"]>

  export type SettingSelectScalar = {
    key?: boolean
    value?: boolean
  }

  export type SettingOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"key" | "value", ExtArgs["result"]["setting"]>

  export type $SettingPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Setting"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      key: string
      value: string
    }, ExtArgs["result"]["setting"]>
    composites: {}
  }

  type SettingGetPayload<S extends boolean | null | undefined | SettingDefaultArgs> = $Result.GetResult<Prisma.$SettingPayload, S>

  type SettingCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SettingFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SettingCountAggregateInputType | true
    }

  export interface SettingDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Setting'], meta: { name: 'Setting' } }
    /**
     * Find zero or one Setting that matches the filter.
     * @param {SettingFindUniqueArgs} args - Arguments to find a Setting
     * @example
     * // Get one Setting
     * const setting = await prisma.setting.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SettingFindUniqueArgs>(args: SelectSubset<T, SettingFindUniqueArgs<ExtArgs>>): Prisma__SettingClient<$Result.GetResult<Prisma.$SettingPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Setting that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SettingFindUniqueOrThrowArgs} args - Arguments to find a Setting
     * @example
     * // Get one Setting
     * const setting = await prisma.setting.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SettingFindUniqueOrThrowArgs>(args: SelectSubset<T, SettingFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SettingClient<$Result.GetResult<Prisma.$SettingPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Setting that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SettingFindFirstArgs} args - Arguments to find a Setting
     * @example
     * // Get one Setting
     * const setting = await prisma.setting.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SettingFindFirstArgs>(args?: SelectSubset<T, SettingFindFirstArgs<ExtArgs>>): Prisma__SettingClient<$Result.GetResult<Prisma.$SettingPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Setting that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SettingFindFirstOrThrowArgs} args - Arguments to find a Setting
     * @example
     * // Get one Setting
     * const setting = await prisma.setting.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SettingFindFirstOrThrowArgs>(args?: SelectSubset<T, SettingFindFirstOrThrowArgs<ExtArgs>>): Prisma__SettingClient<$Result.GetResult<Prisma.$SettingPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Settings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SettingFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Settings
     * const settings = await prisma.setting.findMany()
     * 
     * // Get first 10 Settings
     * const settings = await prisma.setting.findMany({ take: 10 })
     * 
     * // Only select the `key`
     * const settingWithKeyOnly = await prisma.setting.findMany({ select: { key: true } })
     * 
     */
    findMany<T extends SettingFindManyArgs>(args?: SelectSubset<T, SettingFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SettingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Setting.
     * @param {SettingCreateArgs} args - Arguments to create a Setting.
     * @example
     * // Create one Setting
     * const Setting = await prisma.setting.create({
     *   data: {
     *     // ... data to create a Setting
     *   }
     * })
     * 
     */
    create<T extends SettingCreateArgs>(args: SelectSubset<T, SettingCreateArgs<ExtArgs>>): Prisma__SettingClient<$Result.GetResult<Prisma.$SettingPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Settings.
     * @param {SettingCreateManyArgs} args - Arguments to create many Settings.
     * @example
     * // Create many Settings
     * const setting = await prisma.setting.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SettingCreateManyArgs>(args?: SelectSubset<T, SettingCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Settings and returns the data saved in the database.
     * @param {SettingCreateManyAndReturnArgs} args - Arguments to create many Settings.
     * @example
     * // Create many Settings
     * const setting = await prisma.setting.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Settings and only return the `key`
     * const settingWithKeyOnly = await prisma.setting.createManyAndReturn({
     *   select: { key: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SettingCreateManyAndReturnArgs>(args?: SelectSubset<T, SettingCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SettingPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Setting.
     * @param {SettingDeleteArgs} args - Arguments to delete one Setting.
     * @example
     * // Delete one Setting
     * const Setting = await prisma.setting.delete({
     *   where: {
     *     // ... filter to delete one Setting
     *   }
     * })
     * 
     */
    delete<T extends SettingDeleteArgs>(args: SelectSubset<T, SettingDeleteArgs<ExtArgs>>): Prisma__SettingClient<$Result.GetResult<Prisma.$SettingPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Setting.
     * @param {SettingUpdateArgs} args - Arguments to update one Setting.
     * @example
     * // Update one Setting
     * const setting = await prisma.setting.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SettingUpdateArgs>(args: SelectSubset<T, SettingUpdateArgs<ExtArgs>>): Prisma__SettingClient<$Result.GetResult<Prisma.$SettingPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Settings.
     * @param {SettingDeleteManyArgs} args - Arguments to filter Settings to delete.
     * @example
     * // Delete a few Settings
     * const { count } = await prisma.setting.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SettingDeleteManyArgs>(args?: SelectSubset<T, SettingDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Settings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SettingUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Settings
     * const setting = await prisma.setting.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SettingUpdateManyArgs>(args: SelectSubset<T, SettingUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Settings and returns the data updated in the database.
     * @param {SettingUpdateManyAndReturnArgs} args - Arguments to update many Settings.
     * @example
     * // Update many Settings
     * const setting = await prisma.setting.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Settings and only return the `key`
     * const settingWithKeyOnly = await prisma.setting.updateManyAndReturn({
     *   select: { key: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SettingUpdateManyAndReturnArgs>(args: SelectSubset<T, SettingUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SettingPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Setting.
     * @param {SettingUpsertArgs} args - Arguments to update or create a Setting.
     * @example
     * // Update or create a Setting
     * const setting = await prisma.setting.upsert({
     *   create: {
     *     // ... data to create a Setting
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Setting we want to update
     *   }
     * })
     */
    upsert<T extends SettingUpsertArgs>(args: SelectSubset<T, SettingUpsertArgs<ExtArgs>>): Prisma__SettingClient<$Result.GetResult<Prisma.$SettingPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Settings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SettingCountArgs} args - Arguments to filter Settings to count.
     * @example
     * // Count the number of Settings
     * const count = await prisma.setting.count({
     *   where: {
     *     // ... the filter for the Settings we want to count
     *   }
     * })
    **/
    count<T extends SettingCountArgs>(
      args?: Subset<T, SettingCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SettingCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Setting.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SettingAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SettingAggregateArgs>(args: Subset<T, SettingAggregateArgs>): Prisma.PrismaPromise<GetSettingAggregateType<T>>

    /**
     * Group by Setting.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SettingGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SettingGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SettingGroupByArgs['orderBy'] }
        : { orderBy?: SettingGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SettingGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSettingGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Setting model
   */
  readonly fields: SettingFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Setting.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SettingClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Setting model
   */
  interface SettingFieldRefs {
    readonly key: FieldRef<"Setting", 'String'>
    readonly value: FieldRef<"Setting", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Setting findUnique
   */
  export type SettingFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setting
     */
    select?: SettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Setting
     */
    omit?: SettingOmit<ExtArgs> | null
    /**
     * Filter, which Setting to fetch.
     */
    where: SettingWhereUniqueInput
  }

  /**
   * Setting findUniqueOrThrow
   */
  export type SettingFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setting
     */
    select?: SettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Setting
     */
    omit?: SettingOmit<ExtArgs> | null
    /**
     * Filter, which Setting to fetch.
     */
    where: SettingWhereUniqueInput
  }

  /**
   * Setting findFirst
   */
  export type SettingFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setting
     */
    select?: SettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Setting
     */
    omit?: SettingOmit<ExtArgs> | null
    /**
     * Filter, which Setting to fetch.
     */
    where?: SettingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Settings to fetch.
     */
    orderBy?: SettingOrderByWithRelationInput | SettingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Settings.
     */
    cursor?: SettingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Settings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Settings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Settings.
     */
    distinct?: SettingScalarFieldEnum | SettingScalarFieldEnum[]
  }

  /**
   * Setting findFirstOrThrow
   */
  export type SettingFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setting
     */
    select?: SettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Setting
     */
    omit?: SettingOmit<ExtArgs> | null
    /**
     * Filter, which Setting to fetch.
     */
    where?: SettingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Settings to fetch.
     */
    orderBy?: SettingOrderByWithRelationInput | SettingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Settings.
     */
    cursor?: SettingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Settings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Settings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Settings.
     */
    distinct?: SettingScalarFieldEnum | SettingScalarFieldEnum[]
  }

  /**
   * Setting findMany
   */
  export type SettingFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setting
     */
    select?: SettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Setting
     */
    omit?: SettingOmit<ExtArgs> | null
    /**
     * Filter, which Settings to fetch.
     */
    where?: SettingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Settings to fetch.
     */
    orderBy?: SettingOrderByWithRelationInput | SettingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Settings.
     */
    cursor?: SettingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Settings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Settings.
     */
    skip?: number
    distinct?: SettingScalarFieldEnum | SettingScalarFieldEnum[]
  }

  /**
   * Setting create
   */
  export type SettingCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setting
     */
    select?: SettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Setting
     */
    omit?: SettingOmit<ExtArgs> | null
    /**
     * The data needed to create a Setting.
     */
    data: XOR<SettingCreateInput, SettingUncheckedCreateInput>
  }

  /**
   * Setting createMany
   */
  export type SettingCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Settings.
     */
    data: SettingCreateManyInput | SettingCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Setting createManyAndReturn
   */
  export type SettingCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setting
     */
    select?: SettingSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Setting
     */
    omit?: SettingOmit<ExtArgs> | null
    /**
     * The data used to create many Settings.
     */
    data: SettingCreateManyInput | SettingCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Setting update
   */
  export type SettingUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setting
     */
    select?: SettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Setting
     */
    omit?: SettingOmit<ExtArgs> | null
    /**
     * The data needed to update a Setting.
     */
    data: XOR<SettingUpdateInput, SettingUncheckedUpdateInput>
    /**
     * Choose, which Setting to update.
     */
    where: SettingWhereUniqueInput
  }

  /**
   * Setting updateMany
   */
  export type SettingUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Settings.
     */
    data: XOR<SettingUpdateManyMutationInput, SettingUncheckedUpdateManyInput>
    /**
     * Filter which Settings to update
     */
    where?: SettingWhereInput
    /**
     * Limit how many Settings to update.
     */
    limit?: number
  }

  /**
   * Setting updateManyAndReturn
   */
  export type SettingUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setting
     */
    select?: SettingSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Setting
     */
    omit?: SettingOmit<ExtArgs> | null
    /**
     * The data used to update Settings.
     */
    data: XOR<SettingUpdateManyMutationInput, SettingUncheckedUpdateManyInput>
    /**
     * Filter which Settings to update
     */
    where?: SettingWhereInput
    /**
     * Limit how many Settings to update.
     */
    limit?: number
  }

  /**
   * Setting upsert
   */
  export type SettingUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setting
     */
    select?: SettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Setting
     */
    omit?: SettingOmit<ExtArgs> | null
    /**
     * The filter to search for the Setting to update in case it exists.
     */
    where: SettingWhereUniqueInput
    /**
     * In case the Setting found by the `where` argument doesn't exist, create a new Setting with this data.
     */
    create: XOR<SettingCreateInput, SettingUncheckedCreateInput>
    /**
     * In case the Setting was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SettingUpdateInput, SettingUncheckedUpdateInput>
  }

  /**
   * Setting delete
   */
  export type SettingDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setting
     */
    select?: SettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Setting
     */
    omit?: SettingOmit<ExtArgs> | null
    /**
     * Filter which Setting to delete.
     */
    where: SettingWhereUniqueInput
  }

  /**
   * Setting deleteMany
   */
  export type SettingDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Settings to delete
     */
    where?: SettingWhereInput
    /**
     * Limit how many Settings to delete.
     */
    limit?: number
  }

  /**
   * Setting without action
   */
  export type SettingDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setting
     */
    select?: SettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Setting
     */
    omit?: SettingOmit<ExtArgs> | null
  }


  /**
   * Model KeyReset
   */

  export type AggregateKeyReset = {
    _count: KeyResetCountAggregateOutputType | null
    _avg: KeyResetAvgAggregateOutputType | null
    _sum: KeyResetSumAggregateOutputType | null
    _min: KeyResetMinAggregateOutputType | null
    _max: KeyResetMaxAggregateOutputType | null
  }

  export type KeyResetAvgAggregateOutputType = {
    id: number | null
    productId: number | null
    userId: number | null
  }

  export type KeyResetSumAggregateOutputType = {
    id: number | null
    productId: number | null
    userId: number | null
  }

  export type KeyResetMinAggregateOutputType = {
    id: number | null
    productId: number | null
    keyValue: string | null
    userId: number | null
    createdAt: Date | null
  }

  export type KeyResetMaxAggregateOutputType = {
    id: number | null
    productId: number | null
    keyValue: string | null
    userId: number | null
    createdAt: Date | null
  }

  export type KeyResetCountAggregateOutputType = {
    id: number
    productId: number
    keyValue: number
    userId: number
    createdAt: number
    _all: number
  }


  export type KeyResetAvgAggregateInputType = {
    id?: true
    productId?: true
    userId?: true
  }

  export type KeyResetSumAggregateInputType = {
    id?: true
    productId?: true
    userId?: true
  }

  export type KeyResetMinAggregateInputType = {
    id?: true
    productId?: true
    keyValue?: true
    userId?: true
    createdAt?: true
  }

  export type KeyResetMaxAggregateInputType = {
    id?: true
    productId?: true
    keyValue?: true
    userId?: true
    createdAt?: true
  }

  export type KeyResetCountAggregateInputType = {
    id?: true
    productId?: true
    keyValue?: true
    userId?: true
    createdAt?: true
    _all?: true
  }

  export type KeyResetAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which KeyReset to aggregate.
     */
    where?: KeyResetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of KeyResets to fetch.
     */
    orderBy?: KeyResetOrderByWithRelationInput | KeyResetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: KeyResetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` KeyResets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` KeyResets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned KeyResets
    **/
    _count?: true | KeyResetCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: KeyResetAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: KeyResetSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: KeyResetMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: KeyResetMaxAggregateInputType
  }

  export type GetKeyResetAggregateType<T extends KeyResetAggregateArgs> = {
        [P in keyof T & keyof AggregateKeyReset]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateKeyReset[P]>
      : GetScalarType<T[P], AggregateKeyReset[P]>
  }




  export type KeyResetGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: KeyResetWhereInput
    orderBy?: KeyResetOrderByWithAggregationInput | KeyResetOrderByWithAggregationInput[]
    by: KeyResetScalarFieldEnum[] | KeyResetScalarFieldEnum
    having?: KeyResetScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: KeyResetCountAggregateInputType | true
    _avg?: KeyResetAvgAggregateInputType
    _sum?: KeyResetSumAggregateInputType
    _min?: KeyResetMinAggregateInputType
    _max?: KeyResetMaxAggregateInputType
  }

  export type KeyResetGroupByOutputType = {
    id: number
    productId: number
    keyValue: string
    userId: number | null
    createdAt: Date
    _count: KeyResetCountAggregateOutputType | null
    _avg: KeyResetAvgAggregateOutputType | null
    _sum: KeyResetSumAggregateOutputType | null
    _min: KeyResetMinAggregateOutputType | null
    _max: KeyResetMaxAggregateOutputType | null
  }

  type GetKeyResetGroupByPayload<T extends KeyResetGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<KeyResetGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof KeyResetGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], KeyResetGroupByOutputType[P]>
            : GetScalarType<T[P], KeyResetGroupByOutputType[P]>
        }
      >
    >


  export type KeyResetSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productId?: boolean
    keyValue?: boolean
    userId?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["keyReset"]>

  export type KeyResetSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productId?: boolean
    keyValue?: boolean
    userId?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["keyReset"]>

  export type KeyResetSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productId?: boolean
    keyValue?: boolean
    userId?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["keyReset"]>

  export type KeyResetSelectScalar = {
    id?: boolean
    productId?: boolean
    keyValue?: boolean
    userId?: boolean
    createdAt?: boolean
  }

  export type KeyResetOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "productId" | "keyValue" | "userId" | "createdAt", ExtArgs["result"]["keyReset"]>

  export type $KeyResetPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "KeyReset"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      productId: number
      keyValue: string
      userId: number | null
      createdAt: Date
    }, ExtArgs["result"]["keyReset"]>
    composites: {}
  }

  type KeyResetGetPayload<S extends boolean | null | undefined | KeyResetDefaultArgs> = $Result.GetResult<Prisma.$KeyResetPayload, S>

  type KeyResetCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<KeyResetFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: KeyResetCountAggregateInputType | true
    }

  export interface KeyResetDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['KeyReset'], meta: { name: 'KeyReset' } }
    /**
     * Find zero or one KeyReset that matches the filter.
     * @param {KeyResetFindUniqueArgs} args - Arguments to find a KeyReset
     * @example
     * // Get one KeyReset
     * const keyReset = await prisma.keyReset.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends KeyResetFindUniqueArgs>(args: SelectSubset<T, KeyResetFindUniqueArgs<ExtArgs>>): Prisma__KeyResetClient<$Result.GetResult<Prisma.$KeyResetPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one KeyReset that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {KeyResetFindUniqueOrThrowArgs} args - Arguments to find a KeyReset
     * @example
     * // Get one KeyReset
     * const keyReset = await prisma.keyReset.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends KeyResetFindUniqueOrThrowArgs>(args: SelectSubset<T, KeyResetFindUniqueOrThrowArgs<ExtArgs>>): Prisma__KeyResetClient<$Result.GetResult<Prisma.$KeyResetPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first KeyReset that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KeyResetFindFirstArgs} args - Arguments to find a KeyReset
     * @example
     * // Get one KeyReset
     * const keyReset = await prisma.keyReset.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends KeyResetFindFirstArgs>(args?: SelectSubset<T, KeyResetFindFirstArgs<ExtArgs>>): Prisma__KeyResetClient<$Result.GetResult<Prisma.$KeyResetPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first KeyReset that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KeyResetFindFirstOrThrowArgs} args - Arguments to find a KeyReset
     * @example
     * // Get one KeyReset
     * const keyReset = await prisma.keyReset.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends KeyResetFindFirstOrThrowArgs>(args?: SelectSubset<T, KeyResetFindFirstOrThrowArgs<ExtArgs>>): Prisma__KeyResetClient<$Result.GetResult<Prisma.$KeyResetPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more KeyResets that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KeyResetFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all KeyResets
     * const keyResets = await prisma.keyReset.findMany()
     * 
     * // Get first 10 KeyResets
     * const keyResets = await prisma.keyReset.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const keyResetWithIdOnly = await prisma.keyReset.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends KeyResetFindManyArgs>(args?: SelectSubset<T, KeyResetFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KeyResetPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a KeyReset.
     * @param {KeyResetCreateArgs} args - Arguments to create a KeyReset.
     * @example
     * // Create one KeyReset
     * const KeyReset = await prisma.keyReset.create({
     *   data: {
     *     // ... data to create a KeyReset
     *   }
     * })
     * 
     */
    create<T extends KeyResetCreateArgs>(args: SelectSubset<T, KeyResetCreateArgs<ExtArgs>>): Prisma__KeyResetClient<$Result.GetResult<Prisma.$KeyResetPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many KeyResets.
     * @param {KeyResetCreateManyArgs} args - Arguments to create many KeyResets.
     * @example
     * // Create many KeyResets
     * const keyReset = await prisma.keyReset.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends KeyResetCreateManyArgs>(args?: SelectSubset<T, KeyResetCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many KeyResets and returns the data saved in the database.
     * @param {KeyResetCreateManyAndReturnArgs} args - Arguments to create many KeyResets.
     * @example
     * // Create many KeyResets
     * const keyReset = await prisma.keyReset.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many KeyResets and only return the `id`
     * const keyResetWithIdOnly = await prisma.keyReset.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends KeyResetCreateManyAndReturnArgs>(args?: SelectSubset<T, KeyResetCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KeyResetPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a KeyReset.
     * @param {KeyResetDeleteArgs} args - Arguments to delete one KeyReset.
     * @example
     * // Delete one KeyReset
     * const KeyReset = await prisma.keyReset.delete({
     *   where: {
     *     // ... filter to delete one KeyReset
     *   }
     * })
     * 
     */
    delete<T extends KeyResetDeleteArgs>(args: SelectSubset<T, KeyResetDeleteArgs<ExtArgs>>): Prisma__KeyResetClient<$Result.GetResult<Prisma.$KeyResetPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one KeyReset.
     * @param {KeyResetUpdateArgs} args - Arguments to update one KeyReset.
     * @example
     * // Update one KeyReset
     * const keyReset = await prisma.keyReset.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends KeyResetUpdateArgs>(args: SelectSubset<T, KeyResetUpdateArgs<ExtArgs>>): Prisma__KeyResetClient<$Result.GetResult<Prisma.$KeyResetPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more KeyResets.
     * @param {KeyResetDeleteManyArgs} args - Arguments to filter KeyResets to delete.
     * @example
     * // Delete a few KeyResets
     * const { count } = await prisma.keyReset.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends KeyResetDeleteManyArgs>(args?: SelectSubset<T, KeyResetDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more KeyResets.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KeyResetUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many KeyResets
     * const keyReset = await prisma.keyReset.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends KeyResetUpdateManyArgs>(args: SelectSubset<T, KeyResetUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more KeyResets and returns the data updated in the database.
     * @param {KeyResetUpdateManyAndReturnArgs} args - Arguments to update many KeyResets.
     * @example
     * // Update many KeyResets
     * const keyReset = await prisma.keyReset.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more KeyResets and only return the `id`
     * const keyResetWithIdOnly = await prisma.keyReset.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends KeyResetUpdateManyAndReturnArgs>(args: SelectSubset<T, KeyResetUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KeyResetPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one KeyReset.
     * @param {KeyResetUpsertArgs} args - Arguments to update or create a KeyReset.
     * @example
     * // Update or create a KeyReset
     * const keyReset = await prisma.keyReset.upsert({
     *   create: {
     *     // ... data to create a KeyReset
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the KeyReset we want to update
     *   }
     * })
     */
    upsert<T extends KeyResetUpsertArgs>(args: SelectSubset<T, KeyResetUpsertArgs<ExtArgs>>): Prisma__KeyResetClient<$Result.GetResult<Prisma.$KeyResetPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of KeyResets.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KeyResetCountArgs} args - Arguments to filter KeyResets to count.
     * @example
     * // Count the number of KeyResets
     * const count = await prisma.keyReset.count({
     *   where: {
     *     // ... the filter for the KeyResets we want to count
     *   }
     * })
    **/
    count<T extends KeyResetCountArgs>(
      args?: Subset<T, KeyResetCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], KeyResetCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a KeyReset.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KeyResetAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends KeyResetAggregateArgs>(args: Subset<T, KeyResetAggregateArgs>): Prisma.PrismaPromise<GetKeyResetAggregateType<T>>

    /**
     * Group by KeyReset.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KeyResetGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends KeyResetGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: KeyResetGroupByArgs['orderBy'] }
        : { orderBy?: KeyResetGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, KeyResetGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetKeyResetGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the KeyReset model
   */
  readonly fields: KeyResetFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for KeyReset.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__KeyResetClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the KeyReset model
   */
  interface KeyResetFieldRefs {
    readonly id: FieldRef<"KeyReset", 'Int'>
    readonly productId: FieldRef<"KeyReset", 'Int'>
    readonly keyValue: FieldRef<"KeyReset", 'String'>
    readonly userId: FieldRef<"KeyReset", 'Int'>
    readonly createdAt: FieldRef<"KeyReset", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * KeyReset findUnique
   */
  export type KeyResetFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KeyReset
     */
    select?: KeyResetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KeyReset
     */
    omit?: KeyResetOmit<ExtArgs> | null
    /**
     * Filter, which KeyReset to fetch.
     */
    where: KeyResetWhereUniqueInput
  }

  /**
   * KeyReset findUniqueOrThrow
   */
  export type KeyResetFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KeyReset
     */
    select?: KeyResetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KeyReset
     */
    omit?: KeyResetOmit<ExtArgs> | null
    /**
     * Filter, which KeyReset to fetch.
     */
    where: KeyResetWhereUniqueInput
  }

  /**
   * KeyReset findFirst
   */
  export type KeyResetFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KeyReset
     */
    select?: KeyResetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KeyReset
     */
    omit?: KeyResetOmit<ExtArgs> | null
    /**
     * Filter, which KeyReset to fetch.
     */
    where?: KeyResetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of KeyResets to fetch.
     */
    orderBy?: KeyResetOrderByWithRelationInput | KeyResetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for KeyResets.
     */
    cursor?: KeyResetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` KeyResets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` KeyResets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of KeyResets.
     */
    distinct?: KeyResetScalarFieldEnum | KeyResetScalarFieldEnum[]
  }

  /**
   * KeyReset findFirstOrThrow
   */
  export type KeyResetFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KeyReset
     */
    select?: KeyResetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KeyReset
     */
    omit?: KeyResetOmit<ExtArgs> | null
    /**
     * Filter, which KeyReset to fetch.
     */
    where?: KeyResetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of KeyResets to fetch.
     */
    orderBy?: KeyResetOrderByWithRelationInput | KeyResetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for KeyResets.
     */
    cursor?: KeyResetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` KeyResets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` KeyResets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of KeyResets.
     */
    distinct?: KeyResetScalarFieldEnum | KeyResetScalarFieldEnum[]
  }

  /**
   * KeyReset findMany
   */
  export type KeyResetFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KeyReset
     */
    select?: KeyResetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KeyReset
     */
    omit?: KeyResetOmit<ExtArgs> | null
    /**
     * Filter, which KeyResets to fetch.
     */
    where?: KeyResetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of KeyResets to fetch.
     */
    orderBy?: KeyResetOrderByWithRelationInput | KeyResetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing KeyResets.
     */
    cursor?: KeyResetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` KeyResets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` KeyResets.
     */
    skip?: number
    distinct?: KeyResetScalarFieldEnum | KeyResetScalarFieldEnum[]
  }

  /**
   * KeyReset create
   */
  export type KeyResetCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KeyReset
     */
    select?: KeyResetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KeyReset
     */
    omit?: KeyResetOmit<ExtArgs> | null
    /**
     * The data needed to create a KeyReset.
     */
    data: XOR<KeyResetCreateInput, KeyResetUncheckedCreateInput>
  }

  /**
   * KeyReset createMany
   */
  export type KeyResetCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many KeyResets.
     */
    data: KeyResetCreateManyInput | KeyResetCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * KeyReset createManyAndReturn
   */
  export type KeyResetCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KeyReset
     */
    select?: KeyResetSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the KeyReset
     */
    omit?: KeyResetOmit<ExtArgs> | null
    /**
     * The data used to create many KeyResets.
     */
    data: KeyResetCreateManyInput | KeyResetCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * KeyReset update
   */
  export type KeyResetUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KeyReset
     */
    select?: KeyResetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KeyReset
     */
    omit?: KeyResetOmit<ExtArgs> | null
    /**
     * The data needed to update a KeyReset.
     */
    data: XOR<KeyResetUpdateInput, KeyResetUncheckedUpdateInput>
    /**
     * Choose, which KeyReset to update.
     */
    where: KeyResetWhereUniqueInput
  }

  /**
   * KeyReset updateMany
   */
  export type KeyResetUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update KeyResets.
     */
    data: XOR<KeyResetUpdateManyMutationInput, KeyResetUncheckedUpdateManyInput>
    /**
     * Filter which KeyResets to update
     */
    where?: KeyResetWhereInput
    /**
     * Limit how many KeyResets to update.
     */
    limit?: number
  }

  /**
   * KeyReset updateManyAndReturn
   */
  export type KeyResetUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KeyReset
     */
    select?: KeyResetSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the KeyReset
     */
    omit?: KeyResetOmit<ExtArgs> | null
    /**
     * The data used to update KeyResets.
     */
    data: XOR<KeyResetUpdateManyMutationInput, KeyResetUncheckedUpdateManyInput>
    /**
     * Filter which KeyResets to update
     */
    where?: KeyResetWhereInput
    /**
     * Limit how many KeyResets to update.
     */
    limit?: number
  }

  /**
   * KeyReset upsert
   */
  export type KeyResetUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KeyReset
     */
    select?: KeyResetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KeyReset
     */
    omit?: KeyResetOmit<ExtArgs> | null
    /**
     * The filter to search for the KeyReset to update in case it exists.
     */
    where: KeyResetWhereUniqueInput
    /**
     * In case the KeyReset found by the `where` argument doesn't exist, create a new KeyReset with this data.
     */
    create: XOR<KeyResetCreateInput, KeyResetUncheckedCreateInput>
    /**
     * In case the KeyReset was found with the provided `where` argument, update it with this data.
     */
    update: XOR<KeyResetUpdateInput, KeyResetUncheckedUpdateInput>
  }

  /**
   * KeyReset delete
   */
  export type KeyResetDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KeyReset
     */
    select?: KeyResetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KeyReset
     */
    omit?: KeyResetOmit<ExtArgs> | null
    /**
     * Filter which KeyReset to delete.
     */
    where: KeyResetWhereUniqueInput
  }

  /**
   * KeyReset deleteMany
   */
  export type KeyResetDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which KeyResets to delete
     */
    where?: KeyResetWhereInput
    /**
     * Limit how many KeyResets to delete.
     */
    limit?: number
  }

  /**
   * KeyReset without action
   */
  export type KeyResetDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KeyReset
     */
    select?: KeyResetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KeyReset
     */
    omit?: KeyResetOmit<ExtArgs> | null
  }


  /**
   * Model PaymentIntent
   */

  export type AggregatePaymentIntent = {
    _count: PaymentIntentCountAggregateOutputType | null
    _avg: PaymentIntentAvgAggregateOutputType | null
    _sum: PaymentIntentSumAggregateOutputType | null
    _min: PaymentIntentMinAggregateOutputType | null
    _max: PaymentIntentMaxAggregateOutputType | null
  }

  export type PaymentIntentAvgAggregateOutputType = {
    id: number | null
    userId: number | null
    amount: number | null
  }

  export type PaymentIntentSumAggregateOutputType = {
    id: number | null
    userId: number | null
    amount: number | null
  }

  export type PaymentIntentMinAggregateOutputType = {
    id: number | null
    userId: number | null
    kind: string | null
    amount: number | null
    status: string | null
    gatewayRef: string | null
    createdAt: Date | null
  }

  export type PaymentIntentMaxAggregateOutputType = {
    id: number | null
    userId: number | null
    kind: string | null
    amount: number | null
    status: string | null
    gatewayRef: string | null
    createdAt: Date | null
  }

  export type PaymentIntentCountAggregateOutputType = {
    id: number
    userId: number
    kind: number
    amount: number
    status: number
    gatewayRef: number
    createdAt: number
    _all: number
  }


  export type PaymentIntentAvgAggregateInputType = {
    id?: true
    userId?: true
    amount?: true
  }

  export type PaymentIntentSumAggregateInputType = {
    id?: true
    userId?: true
    amount?: true
  }

  export type PaymentIntentMinAggregateInputType = {
    id?: true
    userId?: true
    kind?: true
    amount?: true
    status?: true
    gatewayRef?: true
    createdAt?: true
  }

  export type PaymentIntentMaxAggregateInputType = {
    id?: true
    userId?: true
    kind?: true
    amount?: true
    status?: true
    gatewayRef?: true
    createdAt?: true
  }

  export type PaymentIntentCountAggregateInputType = {
    id?: true
    userId?: true
    kind?: true
    amount?: true
    status?: true
    gatewayRef?: true
    createdAt?: true
    _all?: true
  }

  export type PaymentIntentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PaymentIntent to aggregate.
     */
    where?: PaymentIntentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PaymentIntents to fetch.
     */
    orderBy?: PaymentIntentOrderByWithRelationInput | PaymentIntentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PaymentIntentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PaymentIntents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PaymentIntents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PaymentIntents
    **/
    _count?: true | PaymentIntentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PaymentIntentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PaymentIntentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PaymentIntentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PaymentIntentMaxAggregateInputType
  }

  export type GetPaymentIntentAggregateType<T extends PaymentIntentAggregateArgs> = {
        [P in keyof T & keyof AggregatePaymentIntent]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePaymentIntent[P]>
      : GetScalarType<T[P], AggregatePaymentIntent[P]>
  }




  export type PaymentIntentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PaymentIntentWhereInput
    orderBy?: PaymentIntentOrderByWithAggregationInput | PaymentIntentOrderByWithAggregationInput[]
    by: PaymentIntentScalarFieldEnum[] | PaymentIntentScalarFieldEnum
    having?: PaymentIntentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PaymentIntentCountAggregateInputType | true
    _avg?: PaymentIntentAvgAggregateInputType
    _sum?: PaymentIntentSumAggregateInputType
    _min?: PaymentIntentMinAggregateInputType
    _max?: PaymentIntentMaxAggregateInputType
  }

  export type PaymentIntentGroupByOutputType = {
    id: number
    userId: number
    kind: string
    amount: number
    status: string
    gatewayRef: string | null
    createdAt: Date
    _count: PaymentIntentCountAggregateOutputType | null
    _avg: PaymentIntentAvgAggregateOutputType | null
    _sum: PaymentIntentSumAggregateOutputType | null
    _min: PaymentIntentMinAggregateOutputType | null
    _max: PaymentIntentMaxAggregateOutputType | null
  }

  type GetPaymentIntentGroupByPayload<T extends PaymentIntentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PaymentIntentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PaymentIntentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PaymentIntentGroupByOutputType[P]>
            : GetScalarType<T[P], PaymentIntentGroupByOutputType[P]>
        }
      >
    >


  export type PaymentIntentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    kind?: boolean
    amount?: boolean
    status?: boolean
    gatewayRef?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["paymentIntent"]>

  export type PaymentIntentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    kind?: boolean
    amount?: boolean
    status?: boolean
    gatewayRef?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["paymentIntent"]>

  export type PaymentIntentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    kind?: boolean
    amount?: boolean
    status?: boolean
    gatewayRef?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["paymentIntent"]>

  export type PaymentIntentSelectScalar = {
    id?: boolean
    userId?: boolean
    kind?: boolean
    amount?: boolean
    status?: boolean
    gatewayRef?: boolean
    createdAt?: boolean
  }

  export type PaymentIntentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "kind" | "amount" | "status" | "gatewayRef" | "createdAt", ExtArgs["result"]["paymentIntent"]>

  export type $PaymentIntentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PaymentIntent"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      userId: number
      kind: string
      amount: number
      status: string
      gatewayRef: string | null
      createdAt: Date
    }, ExtArgs["result"]["paymentIntent"]>
    composites: {}
  }

  type PaymentIntentGetPayload<S extends boolean | null | undefined | PaymentIntentDefaultArgs> = $Result.GetResult<Prisma.$PaymentIntentPayload, S>

  type PaymentIntentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PaymentIntentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PaymentIntentCountAggregateInputType | true
    }

  export interface PaymentIntentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PaymentIntent'], meta: { name: 'PaymentIntent' } }
    /**
     * Find zero or one PaymentIntent that matches the filter.
     * @param {PaymentIntentFindUniqueArgs} args - Arguments to find a PaymentIntent
     * @example
     * // Get one PaymentIntent
     * const paymentIntent = await prisma.paymentIntent.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PaymentIntentFindUniqueArgs>(args: SelectSubset<T, PaymentIntentFindUniqueArgs<ExtArgs>>): Prisma__PaymentIntentClient<$Result.GetResult<Prisma.$PaymentIntentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PaymentIntent that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PaymentIntentFindUniqueOrThrowArgs} args - Arguments to find a PaymentIntent
     * @example
     * // Get one PaymentIntent
     * const paymentIntent = await prisma.paymentIntent.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PaymentIntentFindUniqueOrThrowArgs>(args: SelectSubset<T, PaymentIntentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PaymentIntentClient<$Result.GetResult<Prisma.$PaymentIntentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PaymentIntent that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentIntentFindFirstArgs} args - Arguments to find a PaymentIntent
     * @example
     * // Get one PaymentIntent
     * const paymentIntent = await prisma.paymentIntent.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PaymentIntentFindFirstArgs>(args?: SelectSubset<T, PaymentIntentFindFirstArgs<ExtArgs>>): Prisma__PaymentIntentClient<$Result.GetResult<Prisma.$PaymentIntentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PaymentIntent that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentIntentFindFirstOrThrowArgs} args - Arguments to find a PaymentIntent
     * @example
     * // Get one PaymentIntent
     * const paymentIntent = await prisma.paymentIntent.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PaymentIntentFindFirstOrThrowArgs>(args?: SelectSubset<T, PaymentIntentFindFirstOrThrowArgs<ExtArgs>>): Prisma__PaymentIntentClient<$Result.GetResult<Prisma.$PaymentIntentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PaymentIntents that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentIntentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PaymentIntents
     * const paymentIntents = await prisma.paymentIntent.findMany()
     * 
     * // Get first 10 PaymentIntents
     * const paymentIntents = await prisma.paymentIntent.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const paymentIntentWithIdOnly = await prisma.paymentIntent.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PaymentIntentFindManyArgs>(args?: SelectSubset<T, PaymentIntentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentIntentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PaymentIntent.
     * @param {PaymentIntentCreateArgs} args - Arguments to create a PaymentIntent.
     * @example
     * // Create one PaymentIntent
     * const PaymentIntent = await prisma.paymentIntent.create({
     *   data: {
     *     // ... data to create a PaymentIntent
     *   }
     * })
     * 
     */
    create<T extends PaymentIntentCreateArgs>(args: SelectSubset<T, PaymentIntentCreateArgs<ExtArgs>>): Prisma__PaymentIntentClient<$Result.GetResult<Prisma.$PaymentIntentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PaymentIntents.
     * @param {PaymentIntentCreateManyArgs} args - Arguments to create many PaymentIntents.
     * @example
     * // Create many PaymentIntents
     * const paymentIntent = await prisma.paymentIntent.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PaymentIntentCreateManyArgs>(args?: SelectSubset<T, PaymentIntentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PaymentIntents and returns the data saved in the database.
     * @param {PaymentIntentCreateManyAndReturnArgs} args - Arguments to create many PaymentIntents.
     * @example
     * // Create many PaymentIntents
     * const paymentIntent = await prisma.paymentIntent.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PaymentIntents and only return the `id`
     * const paymentIntentWithIdOnly = await prisma.paymentIntent.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PaymentIntentCreateManyAndReturnArgs>(args?: SelectSubset<T, PaymentIntentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentIntentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PaymentIntent.
     * @param {PaymentIntentDeleteArgs} args - Arguments to delete one PaymentIntent.
     * @example
     * // Delete one PaymentIntent
     * const PaymentIntent = await prisma.paymentIntent.delete({
     *   where: {
     *     // ... filter to delete one PaymentIntent
     *   }
     * })
     * 
     */
    delete<T extends PaymentIntentDeleteArgs>(args: SelectSubset<T, PaymentIntentDeleteArgs<ExtArgs>>): Prisma__PaymentIntentClient<$Result.GetResult<Prisma.$PaymentIntentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PaymentIntent.
     * @param {PaymentIntentUpdateArgs} args - Arguments to update one PaymentIntent.
     * @example
     * // Update one PaymentIntent
     * const paymentIntent = await prisma.paymentIntent.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PaymentIntentUpdateArgs>(args: SelectSubset<T, PaymentIntentUpdateArgs<ExtArgs>>): Prisma__PaymentIntentClient<$Result.GetResult<Prisma.$PaymentIntentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PaymentIntents.
     * @param {PaymentIntentDeleteManyArgs} args - Arguments to filter PaymentIntents to delete.
     * @example
     * // Delete a few PaymentIntents
     * const { count } = await prisma.paymentIntent.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PaymentIntentDeleteManyArgs>(args?: SelectSubset<T, PaymentIntentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PaymentIntents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentIntentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PaymentIntents
     * const paymentIntent = await prisma.paymentIntent.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PaymentIntentUpdateManyArgs>(args: SelectSubset<T, PaymentIntentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PaymentIntents and returns the data updated in the database.
     * @param {PaymentIntentUpdateManyAndReturnArgs} args - Arguments to update many PaymentIntents.
     * @example
     * // Update many PaymentIntents
     * const paymentIntent = await prisma.paymentIntent.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PaymentIntents and only return the `id`
     * const paymentIntentWithIdOnly = await prisma.paymentIntent.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PaymentIntentUpdateManyAndReturnArgs>(args: SelectSubset<T, PaymentIntentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentIntentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PaymentIntent.
     * @param {PaymentIntentUpsertArgs} args - Arguments to update or create a PaymentIntent.
     * @example
     * // Update or create a PaymentIntent
     * const paymentIntent = await prisma.paymentIntent.upsert({
     *   create: {
     *     // ... data to create a PaymentIntent
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PaymentIntent we want to update
     *   }
     * })
     */
    upsert<T extends PaymentIntentUpsertArgs>(args: SelectSubset<T, PaymentIntentUpsertArgs<ExtArgs>>): Prisma__PaymentIntentClient<$Result.GetResult<Prisma.$PaymentIntentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PaymentIntents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentIntentCountArgs} args - Arguments to filter PaymentIntents to count.
     * @example
     * // Count the number of PaymentIntents
     * const count = await prisma.paymentIntent.count({
     *   where: {
     *     // ... the filter for the PaymentIntents we want to count
     *   }
     * })
    **/
    count<T extends PaymentIntentCountArgs>(
      args?: Subset<T, PaymentIntentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PaymentIntentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PaymentIntent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentIntentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PaymentIntentAggregateArgs>(args: Subset<T, PaymentIntentAggregateArgs>): Prisma.PrismaPromise<GetPaymentIntentAggregateType<T>>

    /**
     * Group by PaymentIntent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentIntentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PaymentIntentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PaymentIntentGroupByArgs['orderBy'] }
        : { orderBy?: PaymentIntentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PaymentIntentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPaymentIntentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PaymentIntent model
   */
  readonly fields: PaymentIntentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PaymentIntent.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PaymentIntentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PaymentIntent model
   */
  interface PaymentIntentFieldRefs {
    readonly id: FieldRef<"PaymentIntent", 'Int'>
    readonly userId: FieldRef<"PaymentIntent", 'Int'>
    readonly kind: FieldRef<"PaymentIntent", 'String'>
    readonly amount: FieldRef<"PaymentIntent", 'Int'>
    readonly status: FieldRef<"PaymentIntent", 'String'>
    readonly gatewayRef: FieldRef<"PaymentIntent", 'String'>
    readonly createdAt: FieldRef<"PaymentIntent", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PaymentIntent findUnique
   */
  export type PaymentIntentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentIntent
     */
    select?: PaymentIntentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentIntent
     */
    omit?: PaymentIntentOmit<ExtArgs> | null
    /**
     * Filter, which PaymentIntent to fetch.
     */
    where: PaymentIntentWhereUniqueInput
  }

  /**
   * PaymentIntent findUniqueOrThrow
   */
  export type PaymentIntentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentIntent
     */
    select?: PaymentIntentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentIntent
     */
    omit?: PaymentIntentOmit<ExtArgs> | null
    /**
     * Filter, which PaymentIntent to fetch.
     */
    where: PaymentIntentWhereUniqueInput
  }

  /**
   * PaymentIntent findFirst
   */
  export type PaymentIntentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentIntent
     */
    select?: PaymentIntentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentIntent
     */
    omit?: PaymentIntentOmit<ExtArgs> | null
    /**
     * Filter, which PaymentIntent to fetch.
     */
    where?: PaymentIntentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PaymentIntents to fetch.
     */
    orderBy?: PaymentIntentOrderByWithRelationInput | PaymentIntentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PaymentIntents.
     */
    cursor?: PaymentIntentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PaymentIntents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PaymentIntents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PaymentIntents.
     */
    distinct?: PaymentIntentScalarFieldEnum | PaymentIntentScalarFieldEnum[]
  }

  /**
   * PaymentIntent findFirstOrThrow
   */
  export type PaymentIntentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentIntent
     */
    select?: PaymentIntentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentIntent
     */
    omit?: PaymentIntentOmit<ExtArgs> | null
    /**
     * Filter, which PaymentIntent to fetch.
     */
    where?: PaymentIntentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PaymentIntents to fetch.
     */
    orderBy?: PaymentIntentOrderByWithRelationInput | PaymentIntentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PaymentIntents.
     */
    cursor?: PaymentIntentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PaymentIntents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PaymentIntents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PaymentIntents.
     */
    distinct?: PaymentIntentScalarFieldEnum | PaymentIntentScalarFieldEnum[]
  }

  /**
   * PaymentIntent findMany
   */
  export type PaymentIntentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentIntent
     */
    select?: PaymentIntentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentIntent
     */
    omit?: PaymentIntentOmit<ExtArgs> | null
    /**
     * Filter, which PaymentIntents to fetch.
     */
    where?: PaymentIntentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PaymentIntents to fetch.
     */
    orderBy?: PaymentIntentOrderByWithRelationInput | PaymentIntentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PaymentIntents.
     */
    cursor?: PaymentIntentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PaymentIntents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PaymentIntents.
     */
    skip?: number
    distinct?: PaymentIntentScalarFieldEnum | PaymentIntentScalarFieldEnum[]
  }

  /**
   * PaymentIntent create
   */
  export type PaymentIntentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentIntent
     */
    select?: PaymentIntentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentIntent
     */
    omit?: PaymentIntentOmit<ExtArgs> | null
    /**
     * The data needed to create a PaymentIntent.
     */
    data: XOR<PaymentIntentCreateInput, PaymentIntentUncheckedCreateInput>
  }

  /**
   * PaymentIntent createMany
   */
  export type PaymentIntentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PaymentIntents.
     */
    data: PaymentIntentCreateManyInput | PaymentIntentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PaymentIntent createManyAndReturn
   */
  export type PaymentIntentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentIntent
     */
    select?: PaymentIntentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentIntent
     */
    omit?: PaymentIntentOmit<ExtArgs> | null
    /**
     * The data used to create many PaymentIntents.
     */
    data: PaymentIntentCreateManyInput | PaymentIntentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PaymentIntent update
   */
  export type PaymentIntentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentIntent
     */
    select?: PaymentIntentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentIntent
     */
    omit?: PaymentIntentOmit<ExtArgs> | null
    /**
     * The data needed to update a PaymentIntent.
     */
    data: XOR<PaymentIntentUpdateInput, PaymentIntentUncheckedUpdateInput>
    /**
     * Choose, which PaymentIntent to update.
     */
    where: PaymentIntentWhereUniqueInput
  }

  /**
   * PaymentIntent updateMany
   */
  export type PaymentIntentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PaymentIntents.
     */
    data: XOR<PaymentIntentUpdateManyMutationInput, PaymentIntentUncheckedUpdateManyInput>
    /**
     * Filter which PaymentIntents to update
     */
    where?: PaymentIntentWhereInput
    /**
     * Limit how many PaymentIntents to update.
     */
    limit?: number
  }

  /**
   * PaymentIntent updateManyAndReturn
   */
  export type PaymentIntentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentIntent
     */
    select?: PaymentIntentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentIntent
     */
    omit?: PaymentIntentOmit<ExtArgs> | null
    /**
     * The data used to update PaymentIntents.
     */
    data: XOR<PaymentIntentUpdateManyMutationInput, PaymentIntentUncheckedUpdateManyInput>
    /**
     * Filter which PaymentIntents to update
     */
    where?: PaymentIntentWhereInput
    /**
     * Limit how many PaymentIntents to update.
     */
    limit?: number
  }

  /**
   * PaymentIntent upsert
   */
  export type PaymentIntentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentIntent
     */
    select?: PaymentIntentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentIntent
     */
    omit?: PaymentIntentOmit<ExtArgs> | null
    /**
     * The filter to search for the PaymentIntent to update in case it exists.
     */
    where: PaymentIntentWhereUniqueInput
    /**
     * In case the PaymentIntent found by the `where` argument doesn't exist, create a new PaymentIntent with this data.
     */
    create: XOR<PaymentIntentCreateInput, PaymentIntentUncheckedCreateInput>
    /**
     * In case the PaymentIntent was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PaymentIntentUpdateInput, PaymentIntentUncheckedUpdateInput>
  }

  /**
   * PaymentIntent delete
   */
  export type PaymentIntentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentIntent
     */
    select?: PaymentIntentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentIntent
     */
    omit?: PaymentIntentOmit<ExtArgs> | null
    /**
     * Filter which PaymentIntent to delete.
     */
    where: PaymentIntentWhereUniqueInput
  }

  /**
   * PaymentIntent deleteMany
   */
  export type PaymentIntentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PaymentIntents to delete
     */
    where?: PaymentIntentWhereInput
    /**
     * Limit how many PaymentIntents to delete.
     */
    limit?: number
  }

  /**
   * PaymentIntent without action
   */
  export type PaymentIntentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentIntent
     */
    select?: PaymentIntentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentIntent
     */
    omit?: PaymentIntentOmit<ExtArgs> | null
  }


  /**
   * Model Coupon
   */

  export type AggregateCoupon = {
    _count: CouponCountAggregateOutputType | null
    _avg: CouponAvgAggregateOutputType | null
    _sum: CouponSumAggregateOutputType | null
    _min: CouponMinAggregateOutputType | null
    _max: CouponMaxAggregateOutputType | null
  }

  export type CouponAvgAggregateOutputType = {
    id: number | null
    value: number | null
    maxUses: number | null
    usedCount: number | null
  }

  export type CouponSumAggregateOutputType = {
    id: number | null
    value: number | null
    maxUses: number | null
    usedCount: number | null
  }

  export type CouponMinAggregateOutputType = {
    id: number | null
    code: string | null
    type: string | null
    value: number | null
    maxUses: number | null
    usedCount: number | null
    active: boolean | null
    createdAt: Date | null
  }

  export type CouponMaxAggregateOutputType = {
    id: number | null
    code: string | null
    type: string | null
    value: number | null
    maxUses: number | null
    usedCount: number | null
    active: boolean | null
    createdAt: Date | null
  }

  export type CouponCountAggregateOutputType = {
    id: number
    code: number
    type: number
    value: number
    maxUses: number
    usedCount: number
    active: number
    createdAt: number
    _all: number
  }


  export type CouponAvgAggregateInputType = {
    id?: true
    value?: true
    maxUses?: true
    usedCount?: true
  }

  export type CouponSumAggregateInputType = {
    id?: true
    value?: true
    maxUses?: true
    usedCount?: true
  }

  export type CouponMinAggregateInputType = {
    id?: true
    code?: true
    type?: true
    value?: true
    maxUses?: true
    usedCount?: true
    active?: true
    createdAt?: true
  }

  export type CouponMaxAggregateInputType = {
    id?: true
    code?: true
    type?: true
    value?: true
    maxUses?: true
    usedCount?: true
    active?: true
    createdAt?: true
  }

  export type CouponCountAggregateInputType = {
    id?: true
    code?: true
    type?: true
    value?: true
    maxUses?: true
    usedCount?: true
    active?: true
    createdAt?: true
    _all?: true
  }

  export type CouponAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Coupon to aggregate.
     */
    where?: CouponWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Coupons to fetch.
     */
    orderBy?: CouponOrderByWithRelationInput | CouponOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CouponWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Coupons from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Coupons.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Coupons
    **/
    _count?: true | CouponCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CouponAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CouponSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CouponMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CouponMaxAggregateInputType
  }

  export type GetCouponAggregateType<T extends CouponAggregateArgs> = {
        [P in keyof T & keyof AggregateCoupon]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCoupon[P]>
      : GetScalarType<T[P], AggregateCoupon[P]>
  }




  export type CouponGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CouponWhereInput
    orderBy?: CouponOrderByWithAggregationInput | CouponOrderByWithAggregationInput[]
    by: CouponScalarFieldEnum[] | CouponScalarFieldEnum
    having?: CouponScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CouponCountAggregateInputType | true
    _avg?: CouponAvgAggregateInputType
    _sum?: CouponSumAggregateInputType
    _min?: CouponMinAggregateInputType
    _max?: CouponMaxAggregateInputType
  }

  export type CouponGroupByOutputType = {
    id: number
    code: string
    type: string
    value: number
    maxUses: number
    usedCount: number
    active: boolean
    createdAt: Date
    _count: CouponCountAggregateOutputType | null
    _avg: CouponAvgAggregateOutputType | null
    _sum: CouponSumAggregateOutputType | null
    _min: CouponMinAggregateOutputType | null
    _max: CouponMaxAggregateOutputType | null
  }

  type GetCouponGroupByPayload<T extends CouponGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CouponGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CouponGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CouponGroupByOutputType[P]>
            : GetScalarType<T[P], CouponGroupByOutputType[P]>
        }
      >
    >


  export type CouponSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    type?: boolean
    value?: boolean
    maxUses?: boolean
    usedCount?: boolean
    active?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["coupon"]>

  export type CouponSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    type?: boolean
    value?: boolean
    maxUses?: boolean
    usedCount?: boolean
    active?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["coupon"]>

  export type CouponSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    type?: boolean
    value?: boolean
    maxUses?: boolean
    usedCount?: boolean
    active?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["coupon"]>

  export type CouponSelectScalar = {
    id?: boolean
    code?: boolean
    type?: boolean
    value?: boolean
    maxUses?: boolean
    usedCount?: boolean
    active?: boolean
    createdAt?: boolean
  }

  export type CouponOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "code" | "type" | "value" | "maxUses" | "usedCount" | "active" | "createdAt", ExtArgs["result"]["coupon"]>

  export type $CouponPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Coupon"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      code: string
      type: string
      value: number
      maxUses: number
      usedCount: number
      active: boolean
      createdAt: Date
    }, ExtArgs["result"]["coupon"]>
    composites: {}
  }

  type CouponGetPayload<S extends boolean | null | undefined | CouponDefaultArgs> = $Result.GetResult<Prisma.$CouponPayload, S>

  type CouponCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CouponFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CouponCountAggregateInputType | true
    }

  export interface CouponDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Coupon'], meta: { name: 'Coupon' } }
    /**
     * Find zero or one Coupon that matches the filter.
     * @param {CouponFindUniqueArgs} args - Arguments to find a Coupon
     * @example
     * // Get one Coupon
     * const coupon = await prisma.coupon.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CouponFindUniqueArgs>(args: SelectSubset<T, CouponFindUniqueArgs<ExtArgs>>): Prisma__CouponClient<$Result.GetResult<Prisma.$CouponPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Coupon that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CouponFindUniqueOrThrowArgs} args - Arguments to find a Coupon
     * @example
     * // Get one Coupon
     * const coupon = await prisma.coupon.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CouponFindUniqueOrThrowArgs>(args: SelectSubset<T, CouponFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CouponClient<$Result.GetResult<Prisma.$CouponPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Coupon that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CouponFindFirstArgs} args - Arguments to find a Coupon
     * @example
     * // Get one Coupon
     * const coupon = await prisma.coupon.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CouponFindFirstArgs>(args?: SelectSubset<T, CouponFindFirstArgs<ExtArgs>>): Prisma__CouponClient<$Result.GetResult<Prisma.$CouponPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Coupon that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CouponFindFirstOrThrowArgs} args - Arguments to find a Coupon
     * @example
     * // Get one Coupon
     * const coupon = await prisma.coupon.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CouponFindFirstOrThrowArgs>(args?: SelectSubset<T, CouponFindFirstOrThrowArgs<ExtArgs>>): Prisma__CouponClient<$Result.GetResult<Prisma.$CouponPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Coupons that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CouponFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Coupons
     * const coupons = await prisma.coupon.findMany()
     * 
     * // Get first 10 Coupons
     * const coupons = await prisma.coupon.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const couponWithIdOnly = await prisma.coupon.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CouponFindManyArgs>(args?: SelectSubset<T, CouponFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CouponPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Coupon.
     * @param {CouponCreateArgs} args - Arguments to create a Coupon.
     * @example
     * // Create one Coupon
     * const Coupon = await prisma.coupon.create({
     *   data: {
     *     // ... data to create a Coupon
     *   }
     * })
     * 
     */
    create<T extends CouponCreateArgs>(args: SelectSubset<T, CouponCreateArgs<ExtArgs>>): Prisma__CouponClient<$Result.GetResult<Prisma.$CouponPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Coupons.
     * @param {CouponCreateManyArgs} args - Arguments to create many Coupons.
     * @example
     * // Create many Coupons
     * const coupon = await prisma.coupon.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CouponCreateManyArgs>(args?: SelectSubset<T, CouponCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Coupons and returns the data saved in the database.
     * @param {CouponCreateManyAndReturnArgs} args - Arguments to create many Coupons.
     * @example
     * // Create many Coupons
     * const coupon = await prisma.coupon.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Coupons and only return the `id`
     * const couponWithIdOnly = await prisma.coupon.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CouponCreateManyAndReturnArgs>(args?: SelectSubset<T, CouponCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CouponPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Coupon.
     * @param {CouponDeleteArgs} args - Arguments to delete one Coupon.
     * @example
     * // Delete one Coupon
     * const Coupon = await prisma.coupon.delete({
     *   where: {
     *     // ... filter to delete one Coupon
     *   }
     * })
     * 
     */
    delete<T extends CouponDeleteArgs>(args: SelectSubset<T, CouponDeleteArgs<ExtArgs>>): Prisma__CouponClient<$Result.GetResult<Prisma.$CouponPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Coupon.
     * @param {CouponUpdateArgs} args - Arguments to update one Coupon.
     * @example
     * // Update one Coupon
     * const coupon = await prisma.coupon.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CouponUpdateArgs>(args: SelectSubset<T, CouponUpdateArgs<ExtArgs>>): Prisma__CouponClient<$Result.GetResult<Prisma.$CouponPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Coupons.
     * @param {CouponDeleteManyArgs} args - Arguments to filter Coupons to delete.
     * @example
     * // Delete a few Coupons
     * const { count } = await prisma.coupon.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CouponDeleteManyArgs>(args?: SelectSubset<T, CouponDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Coupons.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CouponUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Coupons
     * const coupon = await prisma.coupon.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CouponUpdateManyArgs>(args: SelectSubset<T, CouponUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Coupons and returns the data updated in the database.
     * @param {CouponUpdateManyAndReturnArgs} args - Arguments to update many Coupons.
     * @example
     * // Update many Coupons
     * const coupon = await prisma.coupon.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Coupons and only return the `id`
     * const couponWithIdOnly = await prisma.coupon.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CouponUpdateManyAndReturnArgs>(args: SelectSubset<T, CouponUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CouponPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Coupon.
     * @param {CouponUpsertArgs} args - Arguments to update or create a Coupon.
     * @example
     * // Update or create a Coupon
     * const coupon = await prisma.coupon.upsert({
     *   create: {
     *     // ... data to create a Coupon
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Coupon we want to update
     *   }
     * })
     */
    upsert<T extends CouponUpsertArgs>(args: SelectSubset<T, CouponUpsertArgs<ExtArgs>>): Prisma__CouponClient<$Result.GetResult<Prisma.$CouponPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Coupons.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CouponCountArgs} args - Arguments to filter Coupons to count.
     * @example
     * // Count the number of Coupons
     * const count = await prisma.coupon.count({
     *   where: {
     *     // ... the filter for the Coupons we want to count
     *   }
     * })
    **/
    count<T extends CouponCountArgs>(
      args?: Subset<T, CouponCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CouponCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Coupon.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CouponAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CouponAggregateArgs>(args: Subset<T, CouponAggregateArgs>): Prisma.PrismaPromise<GetCouponAggregateType<T>>

    /**
     * Group by Coupon.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CouponGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CouponGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CouponGroupByArgs['orderBy'] }
        : { orderBy?: CouponGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CouponGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCouponGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Coupon model
   */
  readonly fields: CouponFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Coupon.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CouponClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Coupon model
   */
  interface CouponFieldRefs {
    readonly id: FieldRef<"Coupon", 'Int'>
    readonly code: FieldRef<"Coupon", 'String'>
    readonly type: FieldRef<"Coupon", 'String'>
    readonly value: FieldRef<"Coupon", 'Int'>
    readonly maxUses: FieldRef<"Coupon", 'Int'>
    readonly usedCount: FieldRef<"Coupon", 'Int'>
    readonly active: FieldRef<"Coupon", 'Boolean'>
    readonly createdAt: FieldRef<"Coupon", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Coupon findUnique
   */
  export type CouponFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Coupon
     */
    select?: CouponSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Coupon
     */
    omit?: CouponOmit<ExtArgs> | null
    /**
     * Filter, which Coupon to fetch.
     */
    where: CouponWhereUniqueInput
  }

  /**
   * Coupon findUniqueOrThrow
   */
  export type CouponFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Coupon
     */
    select?: CouponSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Coupon
     */
    omit?: CouponOmit<ExtArgs> | null
    /**
     * Filter, which Coupon to fetch.
     */
    where: CouponWhereUniqueInput
  }

  /**
   * Coupon findFirst
   */
  export type CouponFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Coupon
     */
    select?: CouponSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Coupon
     */
    omit?: CouponOmit<ExtArgs> | null
    /**
     * Filter, which Coupon to fetch.
     */
    where?: CouponWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Coupons to fetch.
     */
    orderBy?: CouponOrderByWithRelationInput | CouponOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Coupons.
     */
    cursor?: CouponWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Coupons from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Coupons.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Coupons.
     */
    distinct?: CouponScalarFieldEnum | CouponScalarFieldEnum[]
  }

  /**
   * Coupon findFirstOrThrow
   */
  export type CouponFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Coupon
     */
    select?: CouponSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Coupon
     */
    omit?: CouponOmit<ExtArgs> | null
    /**
     * Filter, which Coupon to fetch.
     */
    where?: CouponWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Coupons to fetch.
     */
    orderBy?: CouponOrderByWithRelationInput | CouponOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Coupons.
     */
    cursor?: CouponWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Coupons from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Coupons.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Coupons.
     */
    distinct?: CouponScalarFieldEnum | CouponScalarFieldEnum[]
  }

  /**
   * Coupon findMany
   */
  export type CouponFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Coupon
     */
    select?: CouponSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Coupon
     */
    omit?: CouponOmit<ExtArgs> | null
    /**
     * Filter, which Coupons to fetch.
     */
    where?: CouponWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Coupons to fetch.
     */
    orderBy?: CouponOrderByWithRelationInput | CouponOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Coupons.
     */
    cursor?: CouponWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Coupons from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Coupons.
     */
    skip?: number
    distinct?: CouponScalarFieldEnum | CouponScalarFieldEnum[]
  }

  /**
   * Coupon create
   */
  export type CouponCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Coupon
     */
    select?: CouponSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Coupon
     */
    omit?: CouponOmit<ExtArgs> | null
    /**
     * The data needed to create a Coupon.
     */
    data: XOR<CouponCreateInput, CouponUncheckedCreateInput>
  }

  /**
   * Coupon createMany
   */
  export type CouponCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Coupons.
     */
    data: CouponCreateManyInput | CouponCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Coupon createManyAndReturn
   */
  export type CouponCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Coupon
     */
    select?: CouponSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Coupon
     */
    omit?: CouponOmit<ExtArgs> | null
    /**
     * The data used to create many Coupons.
     */
    data: CouponCreateManyInput | CouponCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Coupon update
   */
  export type CouponUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Coupon
     */
    select?: CouponSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Coupon
     */
    omit?: CouponOmit<ExtArgs> | null
    /**
     * The data needed to update a Coupon.
     */
    data: XOR<CouponUpdateInput, CouponUncheckedUpdateInput>
    /**
     * Choose, which Coupon to update.
     */
    where: CouponWhereUniqueInput
  }

  /**
   * Coupon updateMany
   */
  export type CouponUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Coupons.
     */
    data: XOR<CouponUpdateManyMutationInput, CouponUncheckedUpdateManyInput>
    /**
     * Filter which Coupons to update
     */
    where?: CouponWhereInput
    /**
     * Limit how many Coupons to update.
     */
    limit?: number
  }

  /**
   * Coupon updateManyAndReturn
   */
  export type CouponUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Coupon
     */
    select?: CouponSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Coupon
     */
    omit?: CouponOmit<ExtArgs> | null
    /**
     * The data used to update Coupons.
     */
    data: XOR<CouponUpdateManyMutationInput, CouponUncheckedUpdateManyInput>
    /**
     * Filter which Coupons to update
     */
    where?: CouponWhereInput
    /**
     * Limit how many Coupons to update.
     */
    limit?: number
  }

  /**
   * Coupon upsert
   */
  export type CouponUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Coupon
     */
    select?: CouponSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Coupon
     */
    omit?: CouponOmit<ExtArgs> | null
    /**
     * The filter to search for the Coupon to update in case it exists.
     */
    where: CouponWhereUniqueInput
    /**
     * In case the Coupon found by the `where` argument doesn't exist, create a new Coupon with this data.
     */
    create: XOR<CouponCreateInput, CouponUncheckedCreateInput>
    /**
     * In case the Coupon was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CouponUpdateInput, CouponUncheckedUpdateInput>
  }

  /**
   * Coupon delete
   */
  export type CouponDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Coupon
     */
    select?: CouponSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Coupon
     */
    omit?: CouponOmit<ExtArgs> | null
    /**
     * Filter which Coupon to delete.
     */
    where: CouponWhereUniqueInput
  }

  /**
   * Coupon deleteMany
   */
  export type CouponDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Coupons to delete
     */
    where?: CouponWhereInput
    /**
     * Limit how many Coupons to delete.
     */
    limit?: number
  }

  /**
   * Coupon without action
   */
  export type CouponDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Coupon
     */
    select?: CouponSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Coupon
     */
    omit?: CouponOmit<ExtArgs> | null
  }


  /**
   * Model BannedEmail
   */

  export type AggregateBannedEmail = {
    _count: BannedEmailCountAggregateOutputType | null
    _avg: BannedEmailAvgAggregateOutputType | null
    _sum: BannedEmailSumAggregateOutputType | null
    _min: BannedEmailMinAggregateOutputType | null
    _max: BannedEmailMaxAggregateOutputType | null
  }

  export type BannedEmailAvgAggregateOutputType = {
    id: number | null
  }

  export type BannedEmailSumAggregateOutputType = {
    id: number | null
  }

  export type BannedEmailMinAggregateOutputType = {
    id: number | null
    email: string | null
    reason: string | null
    createdAt: Date | null
  }

  export type BannedEmailMaxAggregateOutputType = {
    id: number | null
    email: string | null
    reason: string | null
    createdAt: Date | null
  }

  export type BannedEmailCountAggregateOutputType = {
    id: number
    email: number
    reason: number
    createdAt: number
    _all: number
  }


  export type BannedEmailAvgAggregateInputType = {
    id?: true
  }

  export type BannedEmailSumAggregateInputType = {
    id?: true
  }

  export type BannedEmailMinAggregateInputType = {
    id?: true
    email?: true
    reason?: true
    createdAt?: true
  }

  export type BannedEmailMaxAggregateInputType = {
    id?: true
    email?: true
    reason?: true
    createdAt?: true
  }

  export type BannedEmailCountAggregateInputType = {
    id?: true
    email?: true
    reason?: true
    createdAt?: true
    _all?: true
  }

  export type BannedEmailAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BannedEmail to aggregate.
     */
    where?: BannedEmailWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BannedEmails to fetch.
     */
    orderBy?: BannedEmailOrderByWithRelationInput | BannedEmailOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BannedEmailWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BannedEmails from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BannedEmails.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned BannedEmails
    **/
    _count?: true | BannedEmailCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BannedEmailAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BannedEmailSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BannedEmailMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BannedEmailMaxAggregateInputType
  }

  export type GetBannedEmailAggregateType<T extends BannedEmailAggregateArgs> = {
        [P in keyof T & keyof AggregateBannedEmail]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBannedEmail[P]>
      : GetScalarType<T[P], AggregateBannedEmail[P]>
  }




  export type BannedEmailGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BannedEmailWhereInput
    orderBy?: BannedEmailOrderByWithAggregationInput | BannedEmailOrderByWithAggregationInput[]
    by: BannedEmailScalarFieldEnum[] | BannedEmailScalarFieldEnum
    having?: BannedEmailScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BannedEmailCountAggregateInputType | true
    _avg?: BannedEmailAvgAggregateInputType
    _sum?: BannedEmailSumAggregateInputType
    _min?: BannedEmailMinAggregateInputType
    _max?: BannedEmailMaxAggregateInputType
  }

  export type BannedEmailGroupByOutputType = {
    id: number
    email: string
    reason: string | null
    createdAt: Date
    _count: BannedEmailCountAggregateOutputType | null
    _avg: BannedEmailAvgAggregateOutputType | null
    _sum: BannedEmailSumAggregateOutputType | null
    _min: BannedEmailMinAggregateOutputType | null
    _max: BannedEmailMaxAggregateOutputType | null
  }

  type GetBannedEmailGroupByPayload<T extends BannedEmailGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BannedEmailGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BannedEmailGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BannedEmailGroupByOutputType[P]>
            : GetScalarType<T[P], BannedEmailGroupByOutputType[P]>
        }
      >
    >


  export type BannedEmailSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    reason?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["bannedEmail"]>

  export type BannedEmailSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    reason?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["bannedEmail"]>

  export type BannedEmailSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    reason?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["bannedEmail"]>

  export type BannedEmailSelectScalar = {
    id?: boolean
    email?: boolean
    reason?: boolean
    createdAt?: boolean
  }

  export type BannedEmailOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "email" | "reason" | "createdAt", ExtArgs["result"]["bannedEmail"]>

  export type $BannedEmailPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "BannedEmail"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      email: string
      reason: string | null
      createdAt: Date
    }, ExtArgs["result"]["bannedEmail"]>
    composites: {}
  }

  type BannedEmailGetPayload<S extends boolean | null | undefined | BannedEmailDefaultArgs> = $Result.GetResult<Prisma.$BannedEmailPayload, S>

  type BannedEmailCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<BannedEmailFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BannedEmailCountAggregateInputType | true
    }

  export interface BannedEmailDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['BannedEmail'], meta: { name: 'BannedEmail' } }
    /**
     * Find zero or one BannedEmail that matches the filter.
     * @param {BannedEmailFindUniqueArgs} args - Arguments to find a BannedEmail
     * @example
     * // Get one BannedEmail
     * const bannedEmail = await prisma.bannedEmail.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BannedEmailFindUniqueArgs>(args: SelectSubset<T, BannedEmailFindUniqueArgs<ExtArgs>>): Prisma__BannedEmailClient<$Result.GetResult<Prisma.$BannedEmailPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one BannedEmail that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {BannedEmailFindUniqueOrThrowArgs} args - Arguments to find a BannedEmail
     * @example
     * // Get one BannedEmail
     * const bannedEmail = await prisma.bannedEmail.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BannedEmailFindUniqueOrThrowArgs>(args: SelectSubset<T, BannedEmailFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BannedEmailClient<$Result.GetResult<Prisma.$BannedEmailPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BannedEmail that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BannedEmailFindFirstArgs} args - Arguments to find a BannedEmail
     * @example
     * // Get one BannedEmail
     * const bannedEmail = await prisma.bannedEmail.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BannedEmailFindFirstArgs>(args?: SelectSubset<T, BannedEmailFindFirstArgs<ExtArgs>>): Prisma__BannedEmailClient<$Result.GetResult<Prisma.$BannedEmailPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BannedEmail that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BannedEmailFindFirstOrThrowArgs} args - Arguments to find a BannedEmail
     * @example
     * // Get one BannedEmail
     * const bannedEmail = await prisma.bannedEmail.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BannedEmailFindFirstOrThrowArgs>(args?: SelectSubset<T, BannedEmailFindFirstOrThrowArgs<ExtArgs>>): Prisma__BannedEmailClient<$Result.GetResult<Prisma.$BannedEmailPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more BannedEmails that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BannedEmailFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all BannedEmails
     * const bannedEmails = await prisma.bannedEmail.findMany()
     * 
     * // Get first 10 BannedEmails
     * const bannedEmails = await prisma.bannedEmail.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const bannedEmailWithIdOnly = await prisma.bannedEmail.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BannedEmailFindManyArgs>(args?: SelectSubset<T, BannedEmailFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BannedEmailPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a BannedEmail.
     * @param {BannedEmailCreateArgs} args - Arguments to create a BannedEmail.
     * @example
     * // Create one BannedEmail
     * const BannedEmail = await prisma.bannedEmail.create({
     *   data: {
     *     // ... data to create a BannedEmail
     *   }
     * })
     * 
     */
    create<T extends BannedEmailCreateArgs>(args: SelectSubset<T, BannedEmailCreateArgs<ExtArgs>>): Prisma__BannedEmailClient<$Result.GetResult<Prisma.$BannedEmailPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many BannedEmails.
     * @param {BannedEmailCreateManyArgs} args - Arguments to create many BannedEmails.
     * @example
     * // Create many BannedEmails
     * const bannedEmail = await prisma.bannedEmail.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BannedEmailCreateManyArgs>(args?: SelectSubset<T, BannedEmailCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many BannedEmails and returns the data saved in the database.
     * @param {BannedEmailCreateManyAndReturnArgs} args - Arguments to create many BannedEmails.
     * @example
     * // Create many BannedEmails
     * const bannedEmail = await prisma.bannedEmail.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many BannedEmails and only return the `id`
     * const bannedEmailWithIdOnly = await prisma.bannedEmail.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BannedEmailCreateManyAndReturnArgs>(args?: SelectSubset<T, BannedEmailCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BannedEmailPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a BannedEmail.
     * @param {BannedEmailDeleteArgs} args - Arguments to delete one BannedEmail.
     * @example
     * // Delete one BannedEmail
     * const BannedEmail = await prisma.bannedEmail.delete({
     *   where: {
     *     // ... filter to delete one BannedEmail
     *   }
     * })
     * 
     */
    delete<T extends BannedEmailDeleteArgs>(args: SelectSubset<T, BannedEmailDeleteArgs<ExtArgs>>): Prisma__BannedEmailClient<$Result.GetResult<Prisma.$BannedEmailPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one BannedEmail.
     * @param {BannedEmailUpdateArgs} args - Arguments to update one BannedEmail.
     * @example
     * // Update one BannedEmail
     * const bannedEmail = await prisma.bannedEmail.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BannedEmailUpdateArgs>(args: SelectSubset<T, BannedEmailUpdateArgs<ExtArgs>>): Prisma__BannedEmailClient<$Result.GetResult<Prisma.$BannedEmailPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more BannedEmails.
     * @param {BannedEmailDeleteManyArgs} args - Arguments to filter BannedEmails to delete.
     * @example
     * // Delete a few BannedEmails
     * const { count } = await prisma.bannedEmail.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BannedEmailDeleteManyArgs>(args?: SelectSubset<T, BannedEmailDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BannedEmails.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BannedEmailUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many BannedEmails
     * const bannedEmail = await prisma.bannedEmail.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BannedEmailUpdateManyArgs>(args: SelectSubset<T, BannedEmailUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BannedEmails and returns the data updated in the database.
     * @param {BannedEmailUpdateManyAndReturnArgs} args - Arguments to update many BannedEmails.
     * @example
     * // Update many BannedEmails
     * const bannedEmail = await prisma.bannedEmail.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more BannedEmails and only return the `id`
     * const bannedEmailWithIdOnly = await prisma.bannedEmail.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends BannedEmailUpdateManyAndReturnArgs>(args: SelectSubset<T, BannedEmailUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BannedEmailPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one BannedEmail.
     * @param {BannedEmailUpsertArgs} args - Arguments to update or create a BannedEmail.
     * @example
     * // Update or create a BannedEmail
     * const bannedEmail = await prisma.bannedEmail.upsert({
     *   create: {
     *     // ... data to create a BannedEmail
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the BannedEmail we want to update
     *   }
     * })
     */
    upsert<T extends BannedEmailUpsertArgs>(args: SelectSubset<T, BannedEmailUpsertArgs<ExtArgs>>): Prisma__BannedEmailClient<$Result.GetResult<Prisma.$BannedEmailPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of BannedEmails.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BannedEmailCountArgs} args - Arguments to filter BannedEmails to count.
     * @example
     * // Count the number of BannedEmails
     * const count = await prisma.bannedEmail.count({
     *   where: {
     *     // ... the filter for the BannedEmails we want to count
     *   }
     * })
    **/
    count<T extends BannedEmailCountArgs>(
      args?: Subset<T, BannedEmailCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BannedEmailCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a BannedEmail.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BannedEmailAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends BannedEmailAggregateArgs>(args: Subset<T, BannedEmailAggregateArgs>): Prisma.PrismaPromise<GetBannedEmailAggregateType<T>>

    /**
     * Group by BannedEmail.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BannedEmailGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends BannedEmailGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BannedEmailGroupByArgs['orderBy'] }
        : { orderBy?: BannedEmailGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, BannedEmailGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBannedEmailGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the BannedEmail model
   */
  readonly fields: BannedEmailFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for BannedEmail.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BannedEmailClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the BannedEmail model
   */
  interface BannedEmailFieldRefs {
    readonly id: FieldRef<"BannedEmail", 'Int'>
    readonly email: FieldRef<"BannedEmail", 'String'>
    readonly reason: FieldRef<"BannedEmail", 'String'>
    readonly createdAt: FieldRef<"BannedEmail", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * BannedEmail findUnique
   */
  export type BannedEmailFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BannedEmail
     */
    select?: BannedEmailSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BannedEmail
     */
    omit?: BannedEmailOmit<ExtArgs> | null
    /**
     * Filter, which BannedEmail to fetch.
     */
    where: BannedEmailWhereUniqueInput
  }

  /**
   * BannedEmail findUniqueOrThrow
   */
  export type BannedEmailFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BannedEmail
     */
    select?: BannedEmailSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BannedEmail
     */
    omit?: BannedEmailOmit<ExtArgs> | null
    /**
     * Filter, which BannedEmail to fetch.
     */
    where: BannedEmailWhereUniqueInput
  }

  /**
   * BannedEmail findFirst
   */
  export type BannedEmailFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BannedEmail
     */
    select?: BannedEmailSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BannedEmail
     */
    omit?: BannedEmailOmit<ExtArgs> | null
    /**
     * Filter, which BannedEmail to fetch.
     */
    where?: BannedEmailWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BannedEmails to fetch.
     */
    orderBy?: BannedEmailOrderByWithRelationInput | BannedEmailOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BannedEmails.
     */
    cursor?: BannedEmailWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BannedEmails from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BannedEmails.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BannedEmails.
     */
    distinct?: BannedEmailScalarFieldEnum | BannedEmailScalarFieldEnum[]
  }

  /**
   * BannedEmail findFirstOrThrow
   */
  export type BannedEmailFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BannedEmail
     */
    select?: BannedEmailSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BannedEmail
     */
    omit?: BannedEmailOmit<ExtArgs> | null
    /**
     * Filter, which BannedEmail to fetch.
     */
    where?: BannedEmailWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BannedEmails to fetch.
     */
    orderBy?: BannedEmailOrderByWithRelationInput | BannedEmailOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BannedEmails.
     */
    cursor?: BannedEmailWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BannedEmails from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BannedEmails.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BannedEmails.
     */
    distinct?: BannedEmailScalarFieldEnum | BannedEmailScalarFieldEnum[]
  }

  /**
   * BannedEmail findMany
   */
  export type BannedEmailFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BannedEmail
     */
    select?: BannedEmailSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BannedEmail
     */
    omit?: BannedEmailOmit<ExtArgs> | null
    /**
     * Filter, which BannedEmails to fetch.
     */
    where?: BannedEmailWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BannedEmails to fetch.
     */
    orderBy?: BannedEmailOrderByWithRelationInput | BannedEmailOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing BannedEmails.
     */
    cursor?: BannedEmailWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BannedEmails from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BannedEmails.
     */
    skip?: number
    distinct?: BannedEmailScalarFieldEnum | BannedEmailScalarFieldEnum[]
  }

  /**
   * BannedEmail create
   */
  export type BannedEmailCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BannedEmail
     */
    select?: BannedEmailSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BannedEmail
     */
    omit?: BannedEmailOmit<ExtArgs> | null
    /**
     * The data needed to create a BannedEmail.
     */
    data: XOR<BannedEmailCreateInput, BannedEmailUncheckedCreateInput>
  }

  /**
   * BannedEmail createMany
   */
  export type BannedEmailCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many BannedEmails.
     */
    data: BannedEmailCreateManyInput | BannedEmailCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * BannedEmail createManyAndReturn
   */
  export type BannedEmailCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BannedEmail
     */
    select?: BannedEmailSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BannedEmail
     */
    omit?: BannedEmailOmit<ExtArgs> | null
    /**
     * The data used to create many BannedEmails.
     */
    data: BannedEmailCreateManyInput | BannedEmailCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * BannedEmail update
   */
  export type BannedEmailUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BannedEmail
     */
    select?: BannedEmailSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BannedEmail
     */
    omit?: BannedEmailOmit<ExtArgs> | null
    /**
     * The data needed to update a BannedEmail.
     */
    data: XOR<BannedEmailUpdateInput, BannedEmailUncheckedUpdateInput>
    /**
     * Choose, which BannedEmail to update.
     */
    where: BannedEmailWhereUniqueInput
  }

  /**
   * BannedEmail updateMany
   */
  export type BannedEmailUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update BannedEmails.
     */
    data: XOR<BannedEmailUpdateManyMutationInput, BannedEmailUncheckedUpdateManyInput>
    /**
     * Filter which BannedEmails to update
     */
    where?: BannedEmailWhereInput
    /**
     * Limit how many BannedEmails to update.
     */
    limit?: number
  }

  /**
   * BannedEmail updateManyAndReturn
   */
  export type BannedEmailUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BannedEmail
     */
    select?: BannedEmailSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BannedEmail
     */
    omit?: BannedEmailOmit<ExtArgs> | null
    /**
     * The data used to update BannedEmails.
     */
    data: XOR<BannedEmailUpdateManyMutationInput, BannedEmailUncheckedUpdateManyInput>
    /**
     * Filter which BannedEmails to update
     */
    where?: BannedEmailWhereInput
    /**
     * Limit how many BannedEmails to update.
     */
    limit?: number
  }

  /**
   * BannedEmail upsert
   */
  export type BannedEmailUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BannedEmail
     */
    select?: BannedEmailSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BannedEmail
     */
    omit?: BannedEmailOmit<ExtArgs> | null
    /**
     * The filter to search for the BannedEmail to update in case it exists.
     */
    where: BannedEmailWhereUniqueInput
    /**
     * In case the BannedEmail found by the `where` argument doesn't exist, create a new BannedEmail with this data.
     */
    create: XOR<BannedEmailCreateInput, BannedEmailUncheckedCreateInput>
    /**
     * In case the BannedEmail was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BannedEmailUpdateInput, BannedEmailUncheckedUpdateInput>
  }

  /**
   * BannedEmail delete
   */
  export type BannedEmailDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BannedEmail
     */
    select?: BannedEmailSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BannedEmail
     */
    omit?: BannedEmailOmit<ExtArgs> | null
    /**
     * Filter which BannedEmail to delete.
     */
    where: BannedEmailWhereUniqueInput
  }

  /**
   * BannedEmail deleteMany
   */
  export type BannedEmailDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BannedEmails to delete
     */
    where?: BannedEmailWhereInput
    /**
     * Limit how many BannedEmails to delete.
     */
    limit?: number
  }

  /**
   * BannedEmail without action
   */
  export type BannedEmailDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BannedEmail
     */
    select?: BannedEmailSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BannedEmail
     */
    omit?: BannedEmailOmit<ExtArgs> | null
  }


  /**
   * Model TempMailBackup
   */

  export type AggregateTempMailBackup = {
    _count: TempMailBackupCountAggregateOutputType | null
    _avg: TempMailBackupAvgAggregateOutputType | null
    _sum: TempMailBackupSumAggregateOutputType | null
    _min: TempMailBackupMinAggregateOutputType | null
    _max: TempMailBackupMaxAggregateOutputType | null
  }

  export type TempMailBackupAvgAggregateOutputType = {
    id: number | null
  }

  export type TempMailBackupSumAggregateOutputType = {
    id: number | null
  }

  export type TempMailBackupMinAggregateOutputType = {
    id: number | null
    address: string | null
    token: string | null
    sitesJson: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TempMailBackupMaxAggregateOutputType = {
    id: number | null
    address: string | null
    token: string | null
    sitesJson: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TempMailBackupCountAggregateOutputType = {
    id: number
    address: number
    token: number
    sitesJson: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type TempMailBackupAvgAggregateInputType = {
    id?: true
  }

  export type TempMailBackupSumAggregateInputType = {
    id?: true
  }

  export type TempMailBackupMinAggregateInputType = {
    id?: true
    address?: true
    token?: true
    sitesJson?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TempMailBackupMaxAggregateInputType = {
    id?: true
    address?: true
    token?: true
    sitesJson?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TempMailBackupCountAggregateInputType = {
    id?: true
    address?: true
    token?: true
    sitesJson?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type TempMailBackupAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TempMailBackup to aggregate.
     */
    where?: TempMailBackupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TempMailBackups to fetch.
     */
    orderBy?: TempMailBackupOrderByWithRelationInput | TempMailBackupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TempMailBackupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TempMailBackups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TempMailBackups.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TempMailBackups
    **/
    _count?: true | TempMailBackupCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TempMailBackupAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TempMailBackupSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TempMailBackupMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TempMailBackupMaxAggregateInputType
  }

  export type GetTempMailBackupAggregateType<T extends TempMailBackupAggregateArgs> = {
        [P in keyof T & keyof AggregateTempMailBackup]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTempMailBackup[P]>
      : GetScalarType<T[P], AggregateTempMailBackup[P]>
  }




  export type TempMailBackupGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TempMailBackupWhereInput
    orderBy?: TempMailBackupOrderByWithAggregationInput | TempMailBackupOrderByWithAggregationInput[]
    by: TempMailBackupScalarFieldEnum[] | TempMailBackupScalarFieldEnum
    having?: TempMailBackupScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TempMailBackupCountAggregateInputType | true
    _avg?: TempMailBackupAvgAggregateInputType
    _sum?: TempMailBackupSumAggregateInputType
    _min?: TempMailBackupMinAggregateInputType
    _max?: TempMailBackupMaxAggregateInputType
  }

  export type TempMailBackupGroupByOutputType = {
    id: number
    address: string
    token: string
    sitesJson: string
    createdAt: Date
    updatedAt: Date
    _count: TempMailBackupCountAggregateOutputType | null
    _avg: TempMailBackupAvgAggregateOutputType | null
    _sum: TempMailBackupSumAggregateOutputType | null
    _min: TempMailBackupMinAggregateOutputType | null
    _max: TempMailBackupMaxAggregateOutputType | null
  }

  type GetTempMailBackupGroupByPayload<T extends TempMailBackupGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TempMailBackupGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TempMailBackupGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TempMailBackupGroupByOutputType[P]>
            : GetScalarType<T[P], TempMailBackupGroupByOutputType[P]>
        }
      >
    >


  export type TempMailBackupSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    address?: boolean
    token?: boolean
    sitesJson?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["tempMailBackup"]>

  export type TempMailBackupSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    address?: boolean
    token?: boolean
    sitesJson?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["tempMailBackup"]>

  export type TempMailBackupSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    address?: boolean
    token?: boolean
    sitesJson?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["tempMailBackup"]>

  export type TempMailBackupSelectScalar = {
    id?: boolean
    address?: boolean
    token?: boolean
    sitesJson?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type TempMailBackupOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "address" | "token" | "sitesJson" | "createdAt" | "updatedAt", ExtArgs["result"]["tempMailBackup"]>

  export type $TempMailBackupPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TempMailBackup"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      address: string
      token: string
      sitesJson: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["tempMailBackup"]>
    composites: {}
  }

  type TempMailBackupGetPayload<S extends boolean | null | undefined | TempMailBackupDefaultArgs> = $Result.GetResult<Prisma.$TempMailBackupPayload, S>

  type TempMailBackupCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TempMailBackupFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TempMailBackupCountAggregateInputType | true
    }

  export interface TempMailBackupDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TempMailBackup'], meta: { name: 'TempMailBackup' } }
    /**
     * Find zero or one TempMailBackup that matches the filter.
     * @param {TempMailBackupFindUniqueArgs} args - Arguments to find a TempMailBackup
     * @example
     * // Get one TempMailBackup
     * const tempMailBackup = await prisma.tempMailBackup.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TempMailBackupFindUniqueArgs>(args: SelectSubset<T, TempMailBackupFindUniqueArgs<ExtArgs>>): Prisma__TempMailBackupClient<$Result.GetResult<Prisma.$TempMailBackupPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one TempMailBackup that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TempMailBackupFindUniqueOrThrowArgs} args - Arguments to find a TempMailBackup
     * @example
     * // Get one TempMailBackup
     * const tempMailBackup = await prisma.tempMailBackup.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TempMailBackupFindUniqueOrThrowArgs>(args: SelectSubset<T, TempMailBackupFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TempMailBackupClient<$Result.GetResult<Prisma.$TempMailBackupPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TempMailBackup that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TempMailBackupFindFirstArgs} args - Arguments to find a TempMailBackup
     * @example
     * // Get one TempMailBackup
     * const tempMailBackup = await prisma.tempMailBackup.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TempMailBackupFindFirstArgs>(args?: SelectSubset<T, TempMailBackupFindFirstArgs<ExtArgs>>): Prisma__TempMailBackupClient<$Result.GetResult<Prisma.$TempMailBackupPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TempMailBackup that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TempMailBackupFindFirstOrThrowArgs} args - Arguments to find a TempMailBackup
     * @example
     * // Get one TempMailBackup
     * const tempMailBackup = await prisma.tempMailBackup.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TempMailBackupFindFirstOrThrowArgs>(args?: SelectSubset<T, TempMailBackupFindFirstOrThrowArgs<ExtArgs>>): Prisma__TempMailBackupClient<$Result.GetResult<Prisma.$TempMailBackupPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more TempMailBackups that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TempMailBackupFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TempMailBackups
     * const tempMailBackups = await prisma.tempMailBackup.findMany()
     * 
     * // Get first 10 TempMailBackups
     * const tempMailBackups = await prisma.tempMailBackup.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const tempMailBackupWithIdOnly = await prisma.tempMailBackup.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TempMailBackupFindManyArgs>(args?: SelectSubset<T, TempMailBackupFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TempMailBackupPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a TempMailBackup.
     * @param {TempMailBackupCreateArgs} args - Arguments to create a TempMailBackup.
     * @example
     * // Create one TempMailBackup
     * const TempMailBackup = await prisma.tempMailBackup.create({
     *   data: {
     *     // ... data to create a TempMailBackup
     *   }
     * })
     * 
     */
    create<T extends TempMailBackupCreateArgs>(args: SelectSubset<T, TempMailBackupCreateArgs<ExtArgs>>): Prisma__TempMailBackupClient<$Result.GetResult<Prisma.$TempMailBackupPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many TempMailBackups.
     * @param {TempMailBackupCreateManyArgs} args - Arguments to create many TempMailBackups.
     * @example
     * // Create many TempMailBackups
     * const tempMailBackup = await prisma.tempMailBackup.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TempMailBackupCreateManyArgs>(args?: SelectSubset<T, TempMailBackupCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TempMailBackups and returns the data saved in the database.
     * @param {TempMailBackupCreateManyAndReturnArgs} args - Arguments to create many TempMailBackups.
     * @example
     * // Create many TempMailBackups
     * const tempMailBackup = await prisma.tempMailBackup.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TempMailBackups and only return the `id`
     * const tempMailBackupWithIdOnly = await prisma.tempMailBackup.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TempMailBackupCreateManyAndReturnArgs>(args?: SelectSubset<T, TempMailBackupCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TempMailBackupPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a TempMailBackup.
     * @param {TempMailBackupDeleteArgs} args - Arguments to delete one TempMailBackup.
     * @example
     * // Delete one TempMailBackup
     * const TempMailBackup = await prisma.tempMailBackup.delete({
     *   where: {
     *     // ... filter to delete one TempMailBackup
     *   }
     * })
     * 
     */
    delete<T extends TempMailBackupDeleteArgs>(args: SelectSubset<T, TempMailBackupDeleteArgs<ExtArgs>>): Prisma__TempMailBackupClient<$Result.GetResult<Prisma.$TempMailBackupPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one TempMailBackup.
     * @param {TempMailBackupUpdateArgs} args - Arguments to update one TempMailBackup.
     * @example
     * // Update one TempMailBackup
     * const tempMailBackup = await prisma.tempMailBackup.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TempMailBackupUpdateArgs>(args: SelectSubset<T, TempMailBackupUpdateArgs<ExtArgs>>): Prisma__TempMailBackupClient<$Result.GetResult<Prisma.$TempMailBackupPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more TempMailBackups.
     * @param {TempMailBackupDeleteManyArgs} args - Arguments to filter TempMailBackups to delete.
     * @example
     * // Delete a few TempMailBackups
     * const { count } = await prisma.tempMailBackup.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TempMailBackupDeleteManyArgs>(args?: SelectSubset<T, TempMailBackupDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TempMailBackups.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TempMailBackupUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TempMailBackups
     * const tempMailBackup = await prisma.tempMailBackup.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TempMailBackupUpdateManyArgs>(args: SelectSubset<T, TempMailBackupUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TempMailBackups and returns the data updated in the database.
     * @param {TempMailBackupUpdateManyAndReturnArgs} args - Arguments to update many TempMailBackups.
     * @example
     * // Update many TempMailBackups
     * const tempMailBackup = await prisma.tempMailBackup.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more TempMailBackups and only return the `id`
     * const tempMailBackupWithIdOnly = await prisma.tempMailBackup.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TempMailBackupUpdateManyAndReturnArgs>(args: SelectSubset<T, TempMailBackupUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TempMailBackupPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one TempMailBackup.
     * @param {TempMailBackupUpsertArgs} args - Arguments to update or create a TempMailBackup.
     * @example
     * // Update or create a TempMailBackup
     * const tempMailBackup = await prisma.tempMailBackup.upsert({
     *   create: {
     *     // ... data to create a TempMailBackup
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TempMailBackup we want to update
     *   }
     * })
     */
    upsert<T extends TempMailBackupUpsertArgs>(args: SelectSubset<T, TempMailBackupUpsertArgs<ExtArgs>>): Prisma__TempMailBackupClient<$Result.GetResult<Prisma.$TempMailBackupPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of TempMailBackups.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TempMailBackupCountArgs} args - Arguments to filter TempMailBackups to count.
     * @example
     * // Count the number of TempMailBackups
     * const count = await prisma.tempMailBackup.count({
     *   where: {
     *     // ... the filter for the TempMailBackups we want to count
     *   }
     * })
    **/
    count<T extends TempMailBackupCountArgs>(
      args?: Subset<T, TempMailBackupCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TempMailBackupCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TempMailBackup.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TempMailBackupAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TempMailBackupAggregateArgs>(args: Subset<T, TempMailBackupAggregateArgs>): Prisma.PrismaPromise<GetTempMailBackupAggregateType<T>>

    /**
     * Group by TempMailBackup.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TempMailBackupGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TempMailBackupGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TempMailBackupGroupByArgs['orderBy'] }
        : { orderBy?: TempMailBackupGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TempMailBackupGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTempMailBackupGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TempMailBackup model
   */
  readonly fields: TempMailBackupFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TempMailBackup.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TempMailBackupClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the TempMailBackup model
   */
  interface TempMailBackupFieldRefs {
    readonly id: FieldRef<"TempMailBackup", 'Int'>
    readonly address: FieldRef<"TempMailBackup", 'String'>
    readonly token: FieldRef<"TempMailBackup", 'String'>
    readonly sitesJson: FieldRef<"TempMailBackup", 'String'>
    readonly createdAt: FieldRef<"TempMailBackup", 'DateTime'>
    readonly updatedAt: FieldRef<"TempMailBackup", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * TempMailBackup findUnique
   */
  export type TempMailBackupFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TempMailBackup
     */
    select?: TempMailBackupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TempMailBackup
     */
    omit?: TempMailBackupOmit<ExtArgs> | null
    /**
     * Filter, which TempMailBackup to fetch.
     */
    where: TempMailBackupWhereUniqueInput
  }

  /**
   * TempMailBackup findUniqueOrThrow
   */
  export type TempMailBackupFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TempMailBackup
     */
    select?: TempMailBackupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TempMailBackup
     */
    omit?: TempMailBackupOmit<ExtArgs> | null
    /**
     * Filter, which TempMailBackup to fetch.
     */
    where: TempMailBackupWhereUniqueInput
  }

  /**
   * TempMailBackup findFirst
   */
  export type TempMailBackupFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TempMailBackup
     */
    select?: TempMailBackupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TempMailBackup
     */
    omit?: TempMailBackupOmit<ExtArgs> | null
    /**
     * Filter, which TempMailBackup to fetch.
     */
    where?: TempMailBackupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TempMailBackups to fetch.
     */
    orderBy?: TempMailBackupOrderByWithRelationInput | TempMailBackupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TempMailBackups.
     */
    cursor?: TempMailBackupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TempMailBackups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TempMailBackups.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TempMailBackups.
     */
    distinct?: TempMailBackupScalarFieldEnum | TempMailBackupScalarFieldEnum[]
  }

  /**
   * TempMailBackup findFirstOrThrow
   */
  export type TempMailBackupFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TempMailBackup
     */
    select?: TempMailBackupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TempMailBackup
     */
    omit?: TempMailBackupOmit<ExtArgs> | null
    /**
     * Filter, which TempMailBackup to fetch.
     */
    where?: TempMailBackupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TempMailBackups to fetch.
     */
    orderBy?: TempMailBackupOrderByWithRelationInput | TempMailBackupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TempMailBackups.
     */
    cursor?: TempMailBackupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TempMailBackups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TempMailBackups.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TempMailBackups.
     */
    distinct?: TempMailBackupScalarFieldEnum | TempMailBackupScalarFieldEnum[]
  }

  /**
   * TempMailBackup findMany
   */
  export type TempMailBackupFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TempMailBackup
     */
    select?: TempMailBackupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TempMailBackup
     */
    omit?: TempMailBackupOmit<ExtArgs> | null
    /**
     * Filter, which TempMailBackups to fetch.
     */
    where?: TempMailBackupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TempMailBackups to fetch.
     */
    orderBy?: TempMailBackupOrderByWithRelationInput | TempMailBackupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TempMailBackups.
     */
    cursor?: TempMailBackupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TempMailBackups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TempMailBackups.
     */
    skip?: number
    distinct?: TempMailBackupScalarFieldEnum | TempMailBackupScalarFieldEnum[]
  }

  /**
   * TempMailBackup create
   */
  export type TempMailBackupCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TempMailBackup
     */
    select?: TempMailBackupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TempMailBackup
     */
    omit?: TempMailBackupOmit<ExtArgs> | null
    /**
     * The data needed to create a TempMailBackup.
     */
    data: XOR<TempMailBackupCreateInput, TempMailBackupUncheckedCreateInput>
  }

  /**
   * TempMailBackup createMany
   */
  export type TempMailBackupCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TempMailBackups.
     */
    data: TempMailBackupCreateManyInput | TempMailBackupCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TempMailBackup createManyAndReturn
   */
  export type TempMailBackupCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TempMailBackup
     */
    select?: TempMailBackupSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TempMailBackup
     */
    omit?: TempMailBackupOmit<ExtArgs> | null
    /**
     * The data used to create many TempMailBackups.
     */
    data: TempMailBackupCreateManyInput | TempMailBackupCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TempMailBackup update
   */
  export type TempMailBackupUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TempMailBackup
     */
    select?: TempMailBackupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TempMailBackup
     */
    omit?: TempMailBackupOmit<ExtArgs> | null
    /**
     * The data needed to update a TempMailBackup.
     */
    data: XOR<TempMailBackupUpdateInput, TempMailBackupUncheckedUpdateInput>
    /**
     * Choose, which TempMailBackup to update.
     */
    where: TempMailBackupWhereUniqueInput
  }

  /**
   * TempMailBackup updateMany
   */
  export type TempMailBackupUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TempMailBackups.
     */
    data: XOR<TempMailBackupUpdateManyMutationInput, TempMailBackupUncheckedUpdateManyInput>
    /**
     * Filter which TempMailBackups to update
     */
    where?: TempMailBackupWhereInput
    /**
     * Limit how many TempMailBackups to update.
     */
    limit?: number
  }

  /**
   * TempMailBackup updateManyAndReturn
   */
  export type TempMailBackupUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TempMailBackup
     */
    select?: TempMailBackupSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TempMailBackup
     */
    omit?: TempMailBackupOmit<ExtArgs> | null
    /**
     * The data used to update TempMailBackups.
     */
    data: XOR<TempMailBackupUpdateManyMutationInput, TempMailBackupUncheckedUpdateManyInput>
    /**
     * Filter which TempMailBackups to update
     */
    where?: TempMailBackupWhereInput
    /**
     * Limit how many TempMailBackups to update.
     */
    limit?: number
  }

  /**
   * TempMailBackup upsert
   */
  export type TempMailBackupUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TempMailBackup
     */
    select?: TempMailBackupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TempMailBackup
     */
    omit?: TempMailBackupOmit<ExtArgs> | null
    /**
     * The filter to search for the TempMailBackup to update in case it exists.
     */
    where: TempMailBackupWhereUniqueInput
    /**
     * In case the TempMailBackup found by the `where` argument doesn't exist, create a new TempMailBackup with this data.
     */
    create: XOR<TempMailBackupCreateInput, TempMailBackupUncheckedCreateInput>
    /**
     * In case the TempMailBackup was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TempMailBackupUpdateInput, TempMailBackupUncheckedUpdateInput>
  }

  /**
   * TempMailBackup delete
   */
  export type TempMailBackupDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TempMailBackup
     */
    select?: TempMailBackupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TempMailBackup
     */
    omit?: TempMailBackupOmit<ExtArgs> | null
    /**
     * Filter which TempMailBackup to delete.
     */
    where: TempMailBackupWhereUniqueInput
  }

  /**
   * TempMailBackup deleteMany
   */
  export type TempMailBackupDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TempMailBackups to delete
     */
    where?: TempMailBackupWhereInput
    /**
     * Limit how many TempMailBackups to delete.
     */
    limit?: number
  }

  /**
   * TempMailBackup without action
   */
  export type TempMailBackupDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TempMailBackup
     */
    select?: TempMailBackupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TempMailBackup
     */
    omit?: TempMailBackupOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    name: 'name',
    email: 'email',
    passwordHash: 'passwordHash',
    googleId: 'googleId',
    gender: 'gender',
    avatarUrl: 'avatarUrl',
    role: 'role',
    adminPerms: 'adminPerms',
    walletBalance: 'walletBalance',
    createdAt: 'createdAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const ProductScalarFieldEnum: {
    id: 'id',
    name: 'name',
    category: 'category',
    image: 'image',
    badge: 'badge',
    sort: 'sort',
    active: 'active',
    supportsReset: 'supportsReset',
    videoUrl: 'videoUrl',
    fileUrl: 'fileUrl',
    setupVideoUrl: 'setupVideoUrl',
    apkFileUrl: 'apkFileUrl'
  };

  export type ProductScalarFieldEnum = (typeof ProductScalarFieldEnum)[keyof typeof ProductScalarFieldEnum]


  export const PlanScalarFieldEnum: {
    id: 'id',
    productId: 'productId',
    label: 'label',
    price: 'price',
    available: 'available',
    delivery: 'delivery',
    pspProductId: 'pspProductId',
    pspProductId2: 'pspProductId2',
    pspProductId3: 'pspProductId3',
    pspProductId4: 'pspProductId4',
    pspProductId5: 'pspProductId5',
    sort: 'sort'
  };

  export type PlanScalarFieldEnum = (typeof PlanScalarFieldEnum)[keyof typeof PlanScalarFieldEnum]


  export const StockKeyScalarFieldEnum: {
    id: 'id',
    planId: 'planId',
    value: 'value',
    status: 'status',
    orderId: 'orderId',
    createdAt: 'createdAt'
  };

  export type StockKeyScalarFieldEnum = (typeof StockKeyScalarFieldEnum)[keyof typeof StockKeyScalarFieldEnum]


  export const OrderScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    planId: 'planId',
    productName: 'productName',
    planLabel: 'planLabel',
    amount: 'amount',
    method: 'method',
    status: 'status',
    licenseKey: 'licenseKey',
    gatewayRef: 'gatewayRef',
    pspServer: 'pspServer',
    createdAt: 'createdAt'
  };

  export type OrderScalarFieldEnum = (typeof OrderScalarFieldEnum)[keyof typeof OrderScalarFieldEnum]


  export const LicenseKeyScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    orderId: 'orderId',
    productName: 'productName',
    planLabel: 'planLabel',
    keyValue: 'keyValue',
    createdAt: 'createdAt'
  };

  export type LicenseKeyScalarFieldEnum = (typeof LicenseKeyScalarFieldEnum)[keyof typeof LicenseKeyScalarFieldEnum]


  export const WalletTxScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    type: 'type',
    amount: 'amount',
    note: 'note',
    createdAt: 'createdAt'
  };

  export type WalletTxScalarFieldEnum = (typeof WalletTxScalarFieldEnum)[keyof typeof WalletTxScalarFieldEnum]


  export const TutorialScalarFieldEnum: {
    id: 'id',
    name: 'name',
    description: 'description',
    image: 'image',
    videoUrl: 'videoUrl',
    downloads: 'downloads',
    sort: 'sort'
  };

  export type TutorialScalarFieldEnum = (typeof TutorialScalarFieldEnum)[keyof typeof TutorialScalarFieldEnum]


  export const TopBuyerScalarFieldEnum: {
    id: 'id',
    name: 'name',
    orders: 'orders',
    spent: 'spent',
    sort: 'sort'
  };

  export type TopBuyerScalarFieldEnum = (typeof TopBuyerScalarFieldEnum)[keyof typeof TopBuyerScalarFieldEnum]


  export const SettingScalarFieldEnum: {
    key: 'key',
    value: 'value'
  };

  export type SettingScalarFieldEnum = (typeof SettingScalarFieldEnum)[keyof typeof SettingScalarFieldEnum]


  export const KeyResetScalarFieldEnum: {
    id: 'id',
    productId: 'productId',
    keyValue: 'keyValue',
    userId: 'userId',
    createdAt: 'createdAt'
  };

  export type KeyResetScalarFieldEnum = (typeof KeyResetScalarFieldEnum)[keyof typeof KeyResetScalarFieldEnum]


  export const PaymentIntentScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    kind: 'kind',
    amount: 'amount',
    status: 'status',
    gatewayRef: 'gatewayRef',
    createdAt: 'createdAt'
  };

  export type PaymentIntentScalarFieldEnum = (typeof PaymentIntentScalarFieldEnum)[keyof typeof PaymentIntentScalarFieldEnum]


  export const CouponScalarFieldEnum: {
    id: 'id',
    code: 'code',
    type: 'type',
    value: 'value',
    maxUses: 'maxUses',
    usedCount: 'usedCount',
    active: 'active',
    createdAt: 'createdAt'
  };

  export type CouponScalarFieldEnum = (typeof CouponScalarFieldEnum)[keyof typeof CouponScalarFieldEnum]


  export const BannedEmailScalarFieldEnum: {
    id: 'id',
    email: 'email',
    reason: 'reason',
    createdAt: 'createdAt'
  };

  export type BannedEmailScalarFieldEnum = (typeof BannedEmailScalarFieldEnum)[keyof typeof BannedEmailScalarFieldEnum]


  export const TempMailBackupScalarFieldEnum: {
    id: 'id',
    address: 'address',
    token: 'token',
    sitesJson: 'sitesJson',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type TempMailBackupScalarFieldEnum = (typeof TempMailBackupScalarFieldEnum)[keyof typeof TempMailBackupScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: IntFilter<"User"> | number
    name?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    passwordHash?: StringNullableFilter<"User"> | string | null
    googleId?: StringNullableFilter<"User"> | string | null
    gender?: StringNullableFilter<"User"> | string | null
    avatarUrl?: StringNullableFilter<"User"> | string | null
    role?: StringFilter<"User"> | string
    adminPerms?: StringNullableListFilter<"User">
    walletBalance?: IntFilter<"User"> | number
    createdAt?: DateTimeFilter<"User"> | Date | string
    orders?: OrderListRelationFilter
    licenseKeys?: LicenseKeyListRelationFilter
    walletTxs?: WalletTxListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrderInput | SortOrder
    googleId?: SortOrderInput | SortOrder
    gender?: SortOrderInput | SortOrder
    avatarUrl?: SortOrderInput | SortOrder
    role?: SortOrder
    adminPerms?: SortOrder
    walletBalance?: SortOrder
    createdAt?: SortOrder
    orders?: OrderOrderByRelationAggregateInput
    licenseKeys?: LicenseKeyOrderByRelationAggregateInput
    walletTxs?: WalletTxOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    email?: string
    googleId?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    name?: StringFilter<"User"> | string
    passwordHash?: StringNullableFilter<"User"> | string | null
    gender?: StringNullableFilter<"User"> | string | null
    avatarUrl?: StringNullableFilter<"User"> | string | null
    role?: StringFilter<"User"> | string
    adminPerms?: StringNullableListFilter<"User">
    walletBalance?: IntFilter<"User"> | number
    createdAt?: DateTimeFilter<"User"> | Date | string
    orders?: OrderListRelationFilter
    licenseKeys?: LicenseKeyListRelationFilter
    walletTxs?: WalletTxListRelationFilter
  }, "id" | "email" | "googleId">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrderInput | SortOrder
    googleId?: SortOrderInput | SortOrder
    gender?: SortOrderInput | SortOrder
    avatarUrl?: SortOrderInput | SortOrder
    role?: SortOrder
    adminPerms?: SortOrder
    walletBalance?: SortOrder
    createdAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _avg?: UserAvgOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
    _sum?: UserSumOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"User"> | number
    name?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    passwordHash?: StringNullableWithAggregatesFilter<"User"> | string | null
    googleId?: StringNullableWithAggregatesFilter<"User"> | string | null
    gender?: StringNullableWithAggregatesFilter<"User"> | string | null
    avatarUrl?: StringNullableWithAggregatesFilter<"User"> | string | null
    role?: StringWithAggregatesFilter<"User"> | string
    adminPerms?: StringNullableListFilter<"User">
    walletBalance?: IntWithAggregatesFilter<"User"> | number
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type ProductWhereInput = {
    AND?: ProductWhereInput | ProductWhereInput[]
    OR?: ProductWhereInput[]
    NOT?: ProductWhereInput | ProductWhereInput[]
    id?: IntFilter<"Product"> | number
    name?: StringFilter<"Product"> | string
    category?: StringFilter<"Product"> | string
    image?: StringFilter<"Product"> | string
    badge?: StringNullableFilter<"Product"> | string | null
    sort?: IntFilter<"Product"> | number
    active?: BoolFilter<"Product"> | boolean
    supportsReset?: BoolFilter<"Product"> | boolean
    videoUrl?: StringNullableFilter<"Product"> | string | null
    fileUrl?: StringNullableFilter<"Product"> | string | null
    setupVideoUrl?: StringNullableFilter<"Product"> | string | null
    apkFileUrl?: StringNullableFilter<"Product"> | string | null
    plans?: PlanListRelationFilter
  }

  export type ProductOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    category?: SortOrder
    image?: SortOrder
    badge?: SortOrderInput | SortOrder
    sort?: SortOrder
    active?: SortOrder
    supportsReset?: SortOrder
    videoUrl?: SortOrderInput | SortOrder
    fileUrl?: SortOrderInput | SortOrder
    setupVideoUrl?: SortOrderInput | SortOrder
    apkFileUrl?: SortOrderInput | SortOrder
    plans?: PlanOrderByRelationAggregateInput
  }

  export type ProductWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: ProductWhereInput | ProductWhereInput[]
    OR?: ProductWhereInput[]
    NOT?: ProductWhereInput | ProductWhereInput[]
    name?: StringFilter<"Product"> | string
    category?: StringFilter<"Product"> | string
    image?: StringFilter<"Product"> | string
    badge?: StringNullableFilter<"Product"> | string | null
    sort?: IntFilter<"Product"> | number
    active?: BoolFilter<"Product"> | boolean
    supportsReset?: BoolFilter<"Product"> | boolean
    videoUrl?: StringNullableFilter<"Product"> | string | null
    fileUrl?: StringNullableFilter<"Product"> | string | null
    setupVideoUrl?: StringNullableFilter<"Product"> | string | null
    apkFileUrl?: StringNullableFilter<"Product"> | string | null
    plans?: PlanListRelationFilter
  }, "id">

  export type ProductOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    category?: SortOrder
    image?: SortOrder
    badge?: SortOrderInput | SortOrder
    sort?: SortOrder
    active?: SortOrder
    supportsReset?: SortOrder
    videoUrl?: SortOrderInput | SortOrder
    fileUrl?: SortOrderInput | SortOrder
    setupVideoUrl?: SortOrderInput | SortOrder
    apkFileUrl?: SortOrderInput | SortOrder
    _count?: ProductCountOrderByAggregateInput
    _avg?: ProductAvgOrderByAggregateInput
    _max?: ProductMaxOrderByAggregateInput
    _min?: ProductMinOrderByAggregateInput
    _sum?: ProductSumOrderByAggregateInput
  }

  export type ProductScalarWhereWithAggregatesInput = {
    AND?: ProductScalarWhereWithAggregatesInput | ProductScalarWhereWithAggregatesInput[]
    OR?: ProductScalarWhereWithAggregatesInput[]
    NOT?: ProductScalarWhereWithAggregatesInput | ProductScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Product"> | number
    name?: StringWithAggregatesFilter<"Product"> | string
    category?: StringWithAggregatesFilter<"Product"> | string
    image?: StringWithAggregatesFilter<"Product"> | string
    badge?: StringNullableWithAggregatesFilter<"Product"> | string | null
    sort?: IntWithAggregatesFilter<"Product"> | number
    active?: BoolWithAggregatesFilter<"Product"> | boolean
    supportsReset?: BoolWithAggregatesFilter<"Product"> | boolean
    videoUrl?: StringNullableWithAggregatesFilter<"Product"> | string | null
    fileUrl?: StringNullableWithAggregatesFilter<"Product"> | string | null
    setupVideoUrl?: StringNullableWithAggregatesFilter<"Product"> | string | null
    apkFileUrl?: StringNullableWithAggregatesFilter<"Product"> | string | null
  }

  export type PlanWhereInput = {
    AND?: PlanWhereInput | PlanWhereInput[]
    OR?: PlanWhereInput[]
    NOT?: PlanWhereInput | PlanWhereInput[]
    id?: IntFilter<"Plan"> | number
    productId?: IntFilter<"Plan"> | number
    label?: StringFilter<"Plan"> | string
    price?: IntFilter<"Plan"> | number
    available?: BoolFilter<"Plan"> | boolean
    delivery?: StringFilter<"Plan"> | string
    pspProductId?: StringNullableFilter<"Plan"> | string | null
    pspProductId2?: StringNullableFilter<"Plan"> | string | null
    pspProductId3?: StringNullableFilter<"Plan"> | string | null
    pspProductId4?: StringNullableFilter<"Plan"> | string | null
    pspProductId5?: StringNullableFilter<"Plan"> | string | null
    sort?: IntFilter<"Plan"> | number
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
    stockKeys?: StockKeyListRelationFilter
    orders?: OrderListRelationFilter
  }

  export type PlanOrderByWithRelationInput = {
    id?: SortOrder
    productId?: SortOrder
    label?: SortOrder
    price?: SortOrder
    available?: SortOrder
    delivery?: SortOrder
    pspProductId?: SortOrderInput | SortOrder
    pspProductId2?: SortOrderInput | SortOrder
    pspProductId3?: SortOrderInput | SortOrder
    pspProductId4?: SortOrderInput | SortOrder
    pspProductId5?: SortOrderInput | SortOrder
    sort?: SortOrder
    product?: ProductOrderByWithRelationInput
    stockKeys?: StockKeyOrderByRelationAggregateInput
    orders?: OrderOrderByRelationAggregateInput
  }

  export type PlanWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: PlanWhereInput | PlanWhereInput[]
    OR?: PlanWhereInput[]
    NOT?: PlanWhereInput | PlanWhereInput[]
    productId?: IntFilter<"Plan"> | number
    label?: StringFilter<"Plan"> | string
    price?: IntFilter<"Plan"> | number
    available?: BoolFilter<"Plan"> | boolean
    delivery?: StringFilter<"Plan"> | string
    pspProductId?: StringNullableFilter<"Plan"> | string | null
    pspProductId2?: StringNullableFilter<"Plan"> | string | null
    pspProductId3?: StringNullableFilter<"Plan"> | string | null
    pspProductId4?: StringNullableFilter<"Plan"> | string | null
    pspProductId5?: StringNullableFilter<"Plan"> | string | null
    sort?: IntFilter<"Plan"> | number
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
    stockKeys?: StockKeyListRelationFilter
    orders?: OrderListRelationFilter
  }, "id">

  export type PlanOrderByWithAggregationInput = {
    id?: SortOrder
    productId?: SortOrder
    label?: SortOrder
    price?: SortOrder
    available?: SortOrder
    delivery?: SortOrder
    pspProductId?: SortOrderInput | SortOrder
    pspProductId2?: SortOrderInput | SortOrder
    pspProductId3?: SortOrderInput | SortOrder
    pspProductId4?: SortOrderInput | SortOrder
    pspProductId5?: SortOrderInput | SortOrder
    sort?: SortOrder
    _count?: PlanCountOrderByAggregateInput
    _avg?: PlanAvgOrderByAggregateInput
    _max?: PlanMaxOrderByAggregateInput
    _min?: PlanMinOrderByAggregateInput
    _sum?: PlanSumOrderByAggregateInput
  }

  export type PlanScalarWhereWithAggregatesInput = {
    AND?: PlanScalarWhereWithAggregatesInput | PlanScalarWhereWithAggregatesInput[]
    OR?: PlanScalarWhereWithAggregatesInput[]
    NOT?: PlanScalarWhereWithAggregatesInput | PlanScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Plan"> | number
    productId?: IntWithAggregatesFilter<"Plan"> | number
    label?: StringWithAggregatesFilter<"Plan"> | string
    price?: IntWithAggregatesFilter<"Plan"> | number
    available?: BoolWithAggregatesFilter<"Plan"> | boolean
    delivery?: StringWithAggregatesFilter<"Plan"> | string
    pspProductId?: StringNullableWithAggregatesFilter<"Plan"> | string | null
    pspProductId2?: StringNullableWithAggregatesFilter<"Plan"> | string | null
    pspProductId3?: StringNullableWithAggregatesFilter<"Plan"> | string | null
    pspProductId4?: StringNullableWithAggregatesFilter<"Plan"> | string | null
    pspProductId5?: StringNullableWithAggregatesFilter<"Plan"> | string | null
    sort?: IntWithAggregatesFilter<"Plan"> | number
  }

  export type StockKeyWhereInput = {
    AND?: StockKeyWhereInput | StockKeyWhereInput[]
    OR?: StockKeyWhereInput[]
    NOT?: StockKeyWhereInput | StockKeyWhereInput[]
    id?: IntFilter<"StockKey"> | number
    planId?: IntFilter<"StockKey"> | number
    value?: StringFilter<"StockKey"> | string
    status?: StringFilter<"StockKey"> | string
    orderId?: IntNullableFilter<"StockKey"> | number | null
    createdAt?: DateTimeFilter<"StockKey"> | Date | string
    plan?: XOR<PlanScalarRelationFilter, PlanWhereInput>
  }

  export type StockKeyOrderByWithRelationInput = {
    id?: SortOrder
    planId?: SortOrder
    value?: SortOrder
    status?: SortOrder
    orderId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    plan?: PlanOrderByWithRelationInput
  }

  export type StockKeyWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: StockKeyWhereInput | StockKeyWhereInput[]
    OR?: StockKeyWhereInput[]
    NOT?: StockKeyWhereInput | StockKeyWhereInput[]
    planId?: IntFilter<"StockKey"> | number
    value?: StringFilter<"StockKey"> | string
    status?: StringFilter<"StockKey"> | string
    orderId?: IntNullableFilter<"StockKey"> | number | null
    createdAt?: DateTimeFilter<"StockKey"> | Date | string
    plan?: XOR<PlanScalarRelationFilter, PlanWhereInput>
  }, "id">

  export type StockKeyOrderByWithAggregationInput = {
    id?: SortOrder
    planId?: SortOrder
    value?: SortOrder
    status?: SortOrder
    orderId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: StockKeyCountOrderByAggregateInput
    _avg?: StockKeyAvgOrderByAggregateInput
    _max?: StockKeyMaxOrderByAggregateInput
    _min?: StockKeyMinOrderByAggregateInput
    _sum?: StockKeySumOrderByAggregateInput
  }

  export type StockKeyScalarWhereWithAggregatesInput = {
    AND?: StockKeyScalarWhereWithAggregatesInput | StockKeyScalarWhereWithAggregatesInput[]
    OR?: StockKeyScalarWhereWithAggregatesInput[]
    NOT?: StockKeyScalarWhereWithAggregatesInput | StockKeyScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"StockKey"> | number
    planId?: IntWithAggregatesFilter<"StockKey"> | number
    value?: StringWithAggregatesFilter<"StockKey"> | string
    status?: StringWithAggregatesFilter<"StockKey"> | string
    orderId?: IntNullableWithAggregatesFilter<"StockKey"> | number | null
    createdAt?: DateTimeWithAggregatesFilter<"StockKey"> | Date | string
  }

  export type OrderWhereInput = {
    AND?: OrderWhereInput | OrderWhereInput[]
    OR?: OrderWhereInput[]
    NOT?: OrderWhereInput | OrderWhereInput[]
    id?: IntFilter<"Order"> | number
    userId?: IntFilter<"Order"> | number
    planId?: IntNullableFilter<"Order"> | number | null
    productName?: StringFilter<"Order"> | string
    planLabel?: StringFilter<"Order"> | string
    amount?: IntFilter<"Order"> | number
    method?: StringFilter<"Order"> | string
    status?: StringFilter<"Order"> | string
    licenseKey?: StringNullableFilter<"Order"> | string | null
    gatewayRef?: StringNullableFilter<"Order"> | string | null
    pspServer?: IntFilter<"Order"> | number
    createdAt?: DateTimeFilter<"Order"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    plan?: XOR<PlanNullableScalarRelationFilter, PlanWhereInput> | null
  }

  export type OrderOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    planId?: SortOrderInput | SortOrder
    productName?: SortOrder
    planLabel?: SortOrder
    amount?: SortOrder
    method?: SortOrder
    status?: SortOrder
    licenseKey?: SortOrderInput | SortOrder
    gatewayRef?: SortOrderInput | SortOrder
    pspServer?: SortOrder
    createdAt?: SortOrder
    user?: UserOrderByWithRelationInput
    plan?: PlanOrderByWithRelationInput
  }

  export type OrderWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: OrderWhereInput | OrderWhereInput[]
    OR?: OrderWhereInput[]
    NOT?: OrderWhereInput | OrderWhereInput[]
    userId?: IntFilter<"Order"> | number
    planId?: IntNullableFilter<"Order"> | number | null
    productName?: StringFilter<"Order"> | string
    planLabel?: StringFilter<"Order"> | string
    amount?: IntFilter<"Order"> | number
    method?: StringFilter<"Order"> | string
    status?: StringFilter<"Order"> | string
    licenseKey?: StringNullableFilter<"Order"> | string | null
    gatewayRef?: StringNullableFilter<"Order"> | string | null
    pspServer?: IntFilter<"Order"> | number
    createdAt?: DateTimeFilter<"Order"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    plan?: XOR<PlanNullableScalarRelationFilter, PlanWhereInput> | null
  }, "id">

  export type OrderOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    planId?: SortOrderInput | SortOrder
    productName?: SortOrder
    planLabel?: SortOrder
    amount?: SortOrder
    method?: SortOrder
    status?: SortOrder
    licenseKey?: SortOrderInput | SortOrder
    gatewayRef?: SortOrderInput | SortOrder
    pspServer?: SortOrder
    createdAt?: SortOrder
    _count?: OrderCountOrderByAggregateInput
    _avg?: OrderAvgOrderByAggregateInput
    _max?: OrderMaxOrderByAggregateInput
    _min?: OrderMinOrderByAggregateInput
    _sum?: OrderSumOrderByAggregateInput
  }

  export type OrderScalarWhereWithAggregatesInput = {
    AND?: OrderScalarWhereWithAggregatesInput | OrderScalarWhereWithAggregatesInput[]
    OR?: OrderScalarWhereWithAggregatesInput[]
    NOT?: OrderScalarWhereWithAggregatesInput | OrderScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Order"> | number
    userId?: IntWithAggregatesFilter<"Order"> | number
    planId?: IntNullableWithAggregatesFilter<"Order"> | number | null
    productName?: StringWithAggregatesFilter<"Order"> | string
    planLabel?: StringWithAggregatesFilter<"Order"> | string
    amount?: IntWithAggregatesFilter<"Order"> | number
    method?: StringWithAggregatesFilter<"Order"> | string
    status?: StringWithAggregatesFilter<"Order"> | string
    licenseKey?: StringNullableWithAggregatesFilter<"Order"> | string | null
    gatewayRef?: StringNullableWithAggregatesFilter<"Order"> | string | null
    pspServer?: IntWithAggregatesFilter<"Order"> | number
    createdAt?: DateTimeWithAggregatesFilter<"Order"> | Date | string
  }

  export type LicenseKeyWhereInput = {
    AND?: LicenseKeyWhereInput | LicenseKeyWhereInput[]
    OR?: LicenseKeyWhereInput[]
    NOT?: LicenseKeyWhereInput | LicenseKeyWhereInput[]
    id?: IntFilter<"LicenseKey"> | number
    userId?: IntFilter<"LicenseKey"> | number
    orderId?: IntFilter<"LicenseKey"> | number
    productName?: StringFilter<"LicenseKey"> | string
    planLabel?: StringFilter<"LicenseKey"> | string
    keyValue?: StringFilter<"LicenseKey"> | string
    createdAt?: DateTimeFilter<"LicenseKey"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type LicenseKeyOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    orderId?: SortOrder
    productName?: SortOrder
    planLabel?: SortOrder
    keyValue?: SortOrder
    createdAt?: SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type LicenseKeyWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    orderId?: number
    AND?: LicenseKeyWhereInput | LicenseKeyWhereInput[]
    OR?: LicenseKeyWhereInput[]
    NOT?: LicenseKeyWhereInput | LicenseKeyWhereInput[]
    userId?: IntFilter<"LicenseKey"> | number
    productName?: StringFilter<"LicenseKey"> | string
    planLabel?: StringFilter<"LicenseKey"> | string
    keyValue?: StringFilter<"LicenseKey"> | string
    createdAt?: DateTimeFilter<"LicenseKey"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id" | "orderId">

  export type LicenseKeyOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    orderId?: SortOrder
    productName?: SortOrder
    planLabel?: SortOrder
    keyValue?: SortOrder
    createdAt?: SortOrder
    _count?: LicenseKeyCountOrderByAggregateInput
    _avg?: LicenseKeyAvgOrderByAggregateInput
    _max?: LicenseKeyMaxOrderByAggregateInput
    _min?: LicenseKeyMinOrderByAggregateInput
    _sum?: LicenseKeySumOrderByAggregateInput
  }

  export type LicenseKeyScalarWhereWithAggregatesInput = {
    AND?: LicenseKeyScalarWhereWithAggregatesInput | LicenseKeyScalarWhereWithAggregatesInput[]
    OR?: LicenseKeyScalarWhereWithAggregatesInput[]
    NOT?: LicenseKeyScalarWhereWithAggregatesInput | LicenseKeyScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"LicenseKey"> | number
    userId?: IntWithAggregatesFilter<"LicenseKey"> | number
    orderId?: IntWithAggregatesFilter<"LicenseKey"> | number
    productName?: StringWithAggregatesFilter<"LicenseKey"> | string
    planLabel?: StringWithAggregatesFilter<"LicenseKey"> | string
    keyValue?: StringWithAggregatesFilter<"LicenseKey"> | string
    createdAt?: DateTimeWithAggregatesFilter<"LicenseKey"> | Date | string
  }

  export type WalletTxWhereInput = {
    AND?: WalletTxWhereInput | WalletTxWhereInput[]
    OR?: WalletTxWhereInput[]
    NOT?: WalletTxWhereInput | WalletTxWhereInput[]
    id?: IntFilter<"WalletTx"> | number
    userId?: IntFilter<"WalletTx"> | number
    type?: StringFilter<"WalletTx"> | string
    amount?: IntFilter<"WalletTx"> | number
    note?: StringNullableFilter<"WalletTx"> | string | null
    createdAt?: DateTimeFilter<"WalletTx"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type WalletTxOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    type?: SortOrder
    amount?: SortOrder
    note?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type WalletTxWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: WalletTxWhereInput | WalletTxWhereInput[]
    OR?: WalletTxWhereInput[]
    NOT?: WalletTxWhereInput | WalletTxWhereInput[]
    userId?: IntFilter<"WalletTx"> | number
    type?: StringFilter<"WalletTx"> | string
    amount?: IntFilter<"WalletTx"> | number
    note?: StringNullableFilter<"WalletTx"> | string | null
    createdAt?: DateTimeFilter<"WalletTx"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id">

  export type WalletTxOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    type?: SortOrder
    amount?: SortOrder
    note?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: WalletTxCountOrderByAggregateInput
    _avg?: WalletTxAvgOrderByAggregateInput
    _max?: WalletTxMaxOrderByAggregateInput
    _min?: WalletTxMinOrderByAggregateInput
    _sum?: WalletTxSumOrderByAggregateInput
  }

  export type WalletTxScalarWhereWithAggregatesInput = {
    AND?: WalletTxScalarWhereWithAggregatesInput | WalletTxScalarWhereWithAggregatesInput[]
    OR?: WalletTxScalarWhereWithAggregatesInput[]
    NOT?: WalletTxScalarWhereWithAggregatesInput | WalletTxScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"WalletTx"> | number
    userId?: IntWithAggregatesFilter<"WalletTx"> | number
    type?: StringWithAggregatesFilter<"WalletTx"> | string
    amount?: IntWithAggregatesFilter<"WalletTx"> | number
    note?: StringNullableWithAggregatesFilter<"WalletTx"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"WalletTx"> | Date | string
  }

  export type TutorialWhereInput = {
    AND?: TutorialWhereInput | TutorialWhereInput[]
    OR?: TutorialWhereInput[]
    NOT?: TutorialWhereInput | TutorialWhereInput[]
    id?: IntFilter<"Tutorial"> | number
    name?: StringFilter<"Tutorial"> | string
    description?: StringFilter<"Tutorial"> | string
    image?: StringFilter<"Tutorial"> | string
    videoUrl?: StringFilter<"Tutorial"> | string
    downloads?: StringFilter<"Tutorial"> | string
    sort?: IntFilter<"Tutorial"> | number
  }

  export type TutorialOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    image?: SortOrder
    videoUrl?: SortOrder
    downloads?: SortOrder
    sort?: SortOrder
  }

  export type TutorialWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: TutorialWhereInput | TutorialWhereInput[]
    OR?: TutorialWhereInput[]
    NOT?: TutorialWhereInput | TutorialWhereInput[]
    name?: StringFilter<"Tutorial"> | string
    description?: StringFilter<"Tutorial"> | string
    image?: StringFilter<"Tutorial"> | string
    videoUrl?: StringFilter<"Tutorial"> | string
    downloads?: StringFilter<"Tutorial"> | string
    sort?: IntFilter<"Tutorial"> | number
  }, "id">

  export type TutorialOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    image?: SortOrder
    videoUrl?: SortOrder
    downloads?: SortOrder
    sort?: SortOrder
    _count?: TutorialCountOrderByAggregateInput
    _avg?: TutorialAvgOrderByAggregateInput
    _max?: TutorialMaxOrderByAggregateInput
    _min?: TutorialMinOrderByAggregateInput
    _sum?: TutorialSumOrderByAggregateInput
  }

  export type TutorialScalarWhereWithAggregatesInput = {
    AND?: TutorialScalarWhereWithAggregatesInput | TutorialScalarWhereWithAggregatesInput[]
    OR?: TutorialScalarWhereWithAggregatesInput[]
    NOT?: TutorialScalarWhereWithAggregatesInput | TutorialScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Tutorial"> | number
    name?: StringWithAggregatesFilter<"Tutorial"> | string
    description?: StringWithAggregatesFilter<"Tutorial"> | string
    image?: StringWithAggregatesFilter<"Tutorial"> | string
    videoUrl?: StringWithAggregatesFilter<"Tutorial"> | string
    downloads?: StringWithAggregatesFilter<"Tutorial"> | string
    sort?: IntWithAggregatesFilter<"Tutorial"> | number
  }

  export type TopBuyerWhereInput = {
    AND?: TopBuyerWhereInput | TopBuyerWhereInput[]
    OR?: TopBuyerWhereInput[]
    NOT?: TopBuyerWhereInput | TopBuyerWhereInput[]
    id?: IntFilter<"TopBuyer"> | number
    name?: StringFilter<"TopBuyer"> | string
    orders?: IntFilter<"TopBuyer"> | number
    spent?: IntFilter<"TopBuyer"> | number
    sort?: IntFilter<"TopBuyer"> | number
  }

  export type TopBuyerOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    orders?: SortOrder
    spent?: SortOrder
    sort?: SortOrder
  }

  export type TopBuyerWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: TopBuyerWhereInput | TopBuyerWhereInput[]
    OR?: TopBuyerWhereInput[]
    NOT?: TopBuyerWhereInput | TopBuyerWhereInput[]
    name?: StringFilter<"TopBuyer"> | string
    orders?: IntFilter<"TopBuyer"> | number
    spent?: IntFilter<"TopBuyer"> | number
    sort?: IntFilter<"TopBuyer"> | number
  }, "id">

  export type TopBuyerOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    orders?: SortOrder
    spent?: SortOrder
    sort?: SortOrder
    _count?: TopBuyerCountOrderByAggregateInput
    _avg?: TopBuyerAvgOrderByAggregateInput
    _max?: TopBuyerMaxOrderByAggregateInput
    _min?: TopBuyerMinOrderByAggregateInput
    _sum?: TopBuyerSumOrderByAggregateInput
  }

  export type TopBuyerScalarWhereWithAggregatesInput = {
    AND?: TopBuyerScalarWhereWithAggregatesInput | TopBuyerScalarWhereWithAggregatesInput[]
    OR?: TopBuyerScalarWhereWithAggregatesInput[]
    NOT?: TopBuyerScalarWhereWithAggregatesInput | TopBuyerScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"TopBuyer"> | number
    name?: StringWithAggregatesFilter<"TopBuyer"> | string
    orders?: IntWithAggregatesFilter<"TopBuyer"> | number
    spent?: IntWithAggregatesFilter<"TopBuyer"> | number
    sort?: IntWithAggregatesFilter<"TopBuyer"> | number
  }

  export type SettingWhereInput = {
    AND?: SettingWhereInput | SettingWhereInput[]
    OR?: SettingWhereInput[]
    NOT?: SettingWhereInput | SettingWhereInput[]
    key?: StringFilter<"Setting"> | string
    value?: StringFilter<"Setting"> | string
  }

  export type SettingOrderByWithRelationInput = {
    key?: SortOrder
    value?: SortOrder
  }

  export type SettingWhereUniqueInput = Prisma.AtLeast<{
    key?: string
    AND?: SettingWhereInput | SettingWhereInput[]
    OR?: SettingWhereInput[]
    NOT?: SettingWhereInput | SettingWhereInput[]
    value?: StringFilter<"Setting"> | string
  }, "key">

  export type SettingOrderByWithAggregationInput = {
    key?: SortOrder
    value?: SortOrder
    _count?: SettingCountOrderByAggregateInput
    _max?: SettingMaxOrderByAggregateInput
    _min?: SettingMinOrderByAggregateInput
  }

  export type SettingScalarWhereWithAggregatesInput = {
    AND?: SettingScalarWhereWithAggregatesInput | SettingScalarWhereWithAggregatesInput[]
    OR?: SettingScalarWhereWithAggregatesInput[]
    NOT?: SettingScalarWhereWithAggregatesInput | SettingScalarWhereWithAggregatesInput[]
    key?: StringWithAggregatesFilter<"Setting"> | string
    value?: StringWithAggregatesFilter<"Setting"> | string
  }

  export type KeyResetWhereInput = {
    AND?: KeyResetWhereInput | KeyResetWhereInput[]
    OR?: KeyResetWhereInput[]
    NOT?: KeyResetWhereInput | KeyResetWhereInput[]
    id?: IntFilter<"KeyReset"> | number
    productId?: IntFilter<"KeyReset"> | number
    keyValue?: StringFilter<"KeyReset"> | string
    userId?: IntNullableFilter<"KeyReset"> | number | null
    createdAt?: DateTimeFilter<"KeyReset"> | Date | string
  }

  export type KeyResetOrderByWithRelationInput = {
    id?: SortOrder
    productId?: SortOrder
    keyValue?: SortOrder
    userId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
  }

  export type KeyResetWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: KeyResetWhereInput | KeyResetWhereInput[]
    OR?: KeyResetWhereInput[]
    NOT?: KeyResetWhereInput | KeyResetWhereInput[]
    productId?: IntFilter<"KeyReset"> | number
    keyValue?: StringFilter<"KeyReset"> | string
    userId?: IntNullableFilter<"KeyReset"> | number | null
    createdAt?: DateTimeFilter<"KeyReset"> | Date | string
  }, "id">

  export type KeyResetOrderByWithAggregationInput = {
    id?: SortOrder
    productId?: SortOrder
    keyValue?: SortOrder
    userId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: KeyResetCountOrderByAggregateInput
    _avg?: KeyResetAvgOrderByAggregateInput
    _max?: KeyResetMaxOrderByAggregateInput
    _min?: KeyResetMinOrderByAggregateInput
    _sum?: KeyResetSumOrderByAggregateInput
  }

  export type KeyResetScalarWhereWithAggregatesInput = {
    AND?: KeyResetScalarWhereWithAggregatesInput | KeyResetScalarWhereWithAggregatesInput[]
    OR?: KeyResetScalarWhereWithAggregatesInput[]
    NOT?: KeyResetScalarWhereWithAggregatesInput | KeyResetScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"KeyReset"> | number
    productId?: IntWithAggregatesFilter<"KeyReset"> | number
    keyValue?: StringWithAggregatesFilter<"KeyReset"> | string
    userId?: IntNullableWithAggregatesFilter<"KeyReset"> | number | null
    createdAt?: DateTimeWithAggregatesFilter<"KeyReset"> | Date | string
  }

  export type PaymentIntentWhereInput = {
    AND?: PaymentIntentWhereInput | PaymentIntentWhereInput[]
    OR?: PaymentIntentWhereInput[]
    NOT?: PaymentIntentWhereInput | PaymentIntentWhereInput[]
    id?: IntFilter<"PaymentIntent"> | number
    userId?: IntFilter<"PaymentIntent"> | number
    kind?: StringFilter<"PaymentIntent"> | string
    amount?: IntFilter<"PaymentIntent"> | number
    status?: StringFilter<"PaymentIntent"> | string
    gatewayRef?: StringNullableFilter<"PaymentIntent"> | string | null
    createdAt?: DateTimeFilter<"PaymentIntent"> | Date | string
  }

  export type PaymentIntentOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    kind?: SortOrder
    amount?: SortOrder
    status?: SortOrder
    gatewayRef?: SortOrderInput | SortOrder
    createdAt?: SortOrder
  }

  export type PaymentIntentWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: PaymentIntentWhereInput | PaymentIntentWhereInput[]
    OR?: PaymentIntentWhereInput[]
    NOT?: PaymentIntentWhereInput | PaymentIntentWhereInput[]
    userId?: IntFilter<"PaymentIntent"> | number
    kind?: StringFilter<"PaymentIntent"> | string
    amount?: IntFilter<"PaymentIntent"> | number
    status?: StringFilter<"PaymentIntent"> | string
    gatewayRef?: StringNullableFilter<"PaymentIntent"> | string | null
    createdAt?: DateTimeFilter<"PaymentIntent"> | Date | string
  }, "id">

  export type PaymentIntentOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    kind?: SortOrder
    amount?: SortOrder
    status?: SortOrder
    gatewayRef?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: PaymentIntentCountOrderByAggregateInput
    _avg?: PaymentIntentAvgOrderByAggregateInput
    _max?: PaymentIntentMaxOrderByAggregateInput
    _min?: PaymentIntentMinOrderByAggregateInput
    _sum?: PaymentIntentSumOrderByAggregateInput
  }

  export type PaymentIntentScalarWhereWithAggregatesInput = {
    AND?: PaymentIntentScalarWhereWithAggregatesInput | PaymentIntentScalarWhereWithAggregatesInput[]
    OR?: PaymentIntentScalarWhereWithAggregatesInput[]
    NOT?: PaymentIntentScalarWhereWithAggregatesInput | PaymentIntentScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"PaymentIntent"> | number
    userId?: IntWithAggregatesFilter<"PaymentIntent"> | number
    kind?: StringWithAggregatesFilter<"PaymentIntent"> | string
    amount?: IntWithAggregatesFilter<"PaymentIntent"> | number
    status?: StringWithAggregatesFilter<"PaymentIntent"> | string
    gatewayRef?: StringNullableWithAggregatesFilter<"PaymentIntent"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"PaymentIntent"> | Date | string
  }

  export type CouponWhereInput = {
    AND?: CouponWhereInput | CouponWhereInput[]
    OR?: CouponWhereInput[]
    NOT?: CouponWhereInput | CouponWhereInput[]
    id?: IntFilter<"Coupon"> | number
    code?: StringFilter<"Coupon"> | string
    type?: StringFilter<"Coupon"> | string
    value?: IntFilter<"Coupon"> | number
    maxUses?: IntFilter<"Coupon"> | number
    usedCount?: IntFilter<"Coupon"> | number
    active?: BoolFilter<"Coupon"> | boolean
    createdAt?: DateTimeFilter<"Coupon"> | Date | string
  }

  export type CouponOrderByWithRelationInput = {
    id?: SortOrder
    code?: SortOrder
    type?: SortOrder
    value?: SortOrder
    maxUses?: SortOrder
    usedCount?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
  }

  export type CouponWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    code?: string
    AND?: CouponWhereInput | CouponWhereInput[]
    OR?: CouponWhereInput[]
    NOT?: CouponWhereInput | CouponWhereInput[]
    type?: StringFilter<"Coupon"> | string
    value?: IntFilter<"Coupon"> | number
    maxUses?: IntFilter<"Coupon"> | number
    usedCount?: IntFilter<"Coupon"> | number
    active?: BoolFilter<"Coupon"> | boolean
    createdAt?: DateTimeFilter<"Coupon"> | Date | string
  }, "id" | "code">

  export type CouponOrderByWithAggregationInput = {
    id?: SortOrder
    code?: SortOrder
    type?: SortOrder
    value?: SortOrder
    maxUses?: SortOrder
    usedCount?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
    _count?: CouponCountOrderByAggregateInput
    _avg?: CouponAvgOrderByAggregateInput
    _max?: CouponMaxOrderByAggregateInput
    _min?: CouponMinOrderByAggregateInput
    _sum?: CouponSumOrderByAggregateInput
  }

  export type CouponScalarWhereWithAggregatesInput = {
    AND?: CouponScalarWhereWithAggregatesInput | CouponScalarWhereWithAggregatesInput[]
    OR?: CouponScalarWhereWithAggregatesInput[]
    NOT?: CouponScalarWhereWithAggregatesInput | CouponScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Coupon"> | number
    code?: StringWithAggregatesFilter<"Coupon"> | string
    type?: StringWithAggregatesFilter<"Coupon"> | string
    value?: IntWithAggregatesFilter<"Coupon"> | number
    maxUses?: IntWithAggregatesFilter<"Coupon"> | number
    usedCount?: IntWithAggregatesFilter<"Coupon"> | number
    active?: BoolWithAggregatesFilter<"Coupon"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"Coupon"> | Date | string
  }

  export type BannedEmailWhereInput = {
    AND?: BannedEmailWhereInput | BannedEmailWhereInput[]
    OR?: BannedEmailWhereInput[]
    NOT?: BannedEmailWhereInput | BannedEmailWhereInput[]
    id?: IntFilter<"BannedEmail"> | number
    email?: StringFilter<"BannedEmail"> | string
    reason?: StringNullableFilter<"BannedEmail"> | string | null
    createdAt?: DateTimeFilter<"BannedEmail"> | Date | string
  }

  export type BannedEmailOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    reason?: SortOrderInput | SortOrder
    createdAt?: SortOrder
  }

  export type BannedEmailWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    email?: string
    AND?: BannedEmailWhereInput | BannedEmailWhereInput[]
    OR?: BannedEmailWhereInput[]
    NOT?: BannedEmailWhereInput | BannedEmailWhereInput[]
    reason?: StringNullableFilter<"BannedEmail"> | string | null
    createdAt?: DateTimeFilter<"BannedEmail"> | Date | string
  }, "id" | "email">

  export type BannedEmailOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    reason?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: BannedEmailCountOrderByAggregateInput
    _avg?: BannedEmailAvgOrderByAggregateInput
    _max?: BannedEmailMaxOrderByAggregateInput
    _min?: BannedEmailMinOrderByAggregateInput
    _sum?: BannedEmailSumOrderByAggregateInput
  }

  export type BannedEmailScalarWhereWithAggregatesInput = {
    AND?: BannedEmailScalarWhereWithAggregatesInput | BannedEmailScalarWhereWithAggregatesInput[]
    OR?: BannedEmailScalarWhereWithAggregatesInput[]
    NOT?: BannedEmailScalarWhereWithAggregatesInput | BannedEmailScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"BannedEmail"> | number
    email?: StringWithAggregatesFilter<"BannedEmail"> | string
    reason?: StringNullableWithAggregatesFilter<"BannedEmail"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"BannedEmail"> | Date | string
  }

  export type TempMailBackupWhereInput = {
    AND?: TempMailBackupWhereInput | TempMailBackupWhereInput[]
    OR?: TempMailBackupWhereInput[]
    NOT?: TempMailBackupWhereInput | TempMailBackupWhereInput[]
    id?: IntFilter<"TempMailBackup"> | number
    address?: StringFilter<"TempMailBackup"> | string
    token?: StringFilter<"TempMailBackup"> | string
    sitesJson?: StringFilter<"TempMailBackup"> | string
    createdAt?: DateTimeFilter<"TempMailBackup"> | Date | string
    updatedAt?: DateTimeFilter<"TempMailBackup"> | Date | string
  }

  export type TempMailBackupOrderByWithRelationInput = {
    id?: SortOrder
    address?: SortOrder
    token?: SortOrder
    sitesJson?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TempMailBackupWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    address?: string
    AND?: TempMailBackupWhereInput | TempMailBackupWhereInput[]
    OR?: TempMailBackupWhereInput[]
    NOT?: TempMailBackupWhereInput | TempMailBackupWhereInput[]
    token?: StringFilter<"TempMailBackup"> | string
    sitesJson?: StringFilter<"TempMailBackup"> | string
    createdAt?: DateTimeFilter<"TempMailBackup"> | Date | string
    updatedAt?: DateTimeFilter<"TempMailBackup"> | Date | string
  }, "id" | "address">

  export type TempMailBackupOrderByWithAggregationInput = {
    id?: SortOrder
    address?: SortOrder
    token?: SortOrder
    sitesJson?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: TempMailBackupCountOrderByAggregateInput
    _avg?: TempMailBackupAvgOrderByAggregateInput
    _max?: TempMailBackupMaxOrderByAggregateInput
    _min?: TempMailBackupMinOrderByAggregateInput
    _sum?: TempMailBackupSumOrderByAggregateInput
  }

  export type TempMailBackupScalarWhereWithAggregatesInput = {
    AND?: TempMailBackupScalarWhereWithAggregatesInput | TempMailBackupScalarWhereWithAggregatesInput[]
    OR?: TempMailBackupScalarWhereWithAggregatesInput[]
    NOT?: TempMailBackupScalarWhereWithAggregatesInput | TempMailBackupScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"TempMailBackup"> | number
    address?: StringWithAggregatesFilter<"TempMailBackup"> | string
    token?: StringWithAggregatesFilter<"TempMailBackup"> | string
    sitesJson?: StringWithAggregatesFilter<"TempMailBackup"> | string
    createdAt?: DateTimeWithAggregatesFilter<"TempMailBackup"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"TempMailBackup"> | Date | string
  }

  export type UserCreateInput = {
    name: string
    email: string
    passwordHash?: string | null
    googleId?: string | null
    gender?: string | null
    avatarUrl?: string | null
    role?: string
    adminPerms?: UserCreateadminPermsInput | string[]
    walletBalance?: number
    createdAt?: Date | string
    orders?: OrderCreateNestedManyWithoutUserInput
    licenseKeys?: LicenseKeyCreateNestedManyWithoutUserInput
    walletTxs?: WalletTxCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: number
    name: string
    email: string
    passwordHash?: string | null
    googleId?: string | null
    gender?: string | null
    avatarUrl?: string | null
    role?: string
    adminPerms?: UserCreateadminPermsInput | string[]
    walletBalance?: number
    createdAt?: Date | string
    orders?: OrderUncheckedCreateNestedManyWithoutUserInput
    licenseKeys?: LicenseKeyUncheckedCreateNestedManyWithoutUserInput
    walletTxs?: WalletTxUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    googleId?: NullableStringFieldUpdateOperationsInput | string | null
    gender?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    adminPerms?: UserUpdateadminPermsInput | string[]
    walletBalance?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    orders?: OrderUpdateManyWithoutUserNestedInput
    licenseKeys?: LicenseKeyUpdateManyWithoutUserNestedInput
    walletTxs?: WalletTxUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    googleId?: NullableStringFieldUpdateOperationsInput | string | null
    gender?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    adminPerms?: UserUpdateadminPermsInput | string[]
    walletBalance?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    orders?: OrderUncheckedUpdateManyWithoutUserNestedInput
    licenseKeys?: LicenseKeyUncheckedUpdateManyWithoutUserNestedInput
    walletTxs?: WalletTxUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: number
    name: string
    email: string
    passwordHash?: string | null
    googleId?: string | null
    gender?: string | null
    avatarUrl?: string | null
    role?: string
    adminPerms?: UserCreateadminPermsInput | string[]
    walletBalance?: number
    createdAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    googleId?: NullableStringFieldUpdateOperationsInput | string | null
    gender?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    adminPerms?: UserUpdateadminPermsInput | string[]
    walletBalance?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    googleId?: NullableStringFieldUpdateOperationsInput | string | null
    gender?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    adminPerms?: UserUpdateadminPermsInput | string[]
    walletBalance?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductCreateInput = {
    name: string
    category: string
    image: string
    badge?: string | null
    sort?: number
    active?: boolean
    supportsReset?: boolean
    videoUrl?: string | null
    fileUrl?: string | null
    setupVideoUrl?: string | null
    apkFileUrl?: string | null
    plans?: PlanCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateInput = {
    id?: number
    name: string
    category: string
    image: string
    badge?: string | null
    sort?: number
    active?: boolean
    supportsReset?: boolean
    videoUrl?: string | null
    fileUrl?: string | null
    setupVideoUrl?: string | null
    apkFileUrl?: string | null
    plans?: PlanUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    badge?: NullableStringFieldUpdateOperationsInput | string | null
    sort?: IntFieldUpdateOperationsInput | number
    active?: BoolFieldUpdateOperationsInput | boolean
    supportsReset?: BoolFieldUpdateOperationsInput | boolean
    videoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    fileUrl?: NullableStringFieldUpdateOperationsInput | string | null
    setupVideoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    apkFileUrl?: NullableStringFieldUpdateOperationsInput | string | null
    plans?: PlanUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    badge?: NullableStringFieldUpdateOperationsInput | string | null
    sort?: IntFieldUpdateOperationsInput | number
    active?: BoolFieldUpdateOperationsInput | boolean
    supportsReset?: BoolFieldUpdateOperationsInput | boolean
    videoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    fileUrl?: NullableStringFieldUpdateOperationsInput | string | null
    setupVideoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    apkFileUrl?: NullableStringFieldUpdateOperationsInput | string | null
    plans?: PlanUncheckedUpdateManyWithoutProductNestedInput
  }

  export type ProductCreateManyInput = {
    id?: number
    name: string
    category: string
    image: string
    badge?: string | null
    sort?: number
    active?: boolean
    supportsReset?: boolean
    videoUrl?: string | null
    fileUrl?: string | null
    setupVideoUrl?: string | null
    apkFileUrl?: string | null
  }

  export type ProductUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    badge?: NullableStringFieldUpdateOperationsInput | string | null
    sort?: IntFieldUpdateOperationsInput | number
    active?: BoolFieldUpdateOperationsInput | boolean
    supportsReset?: BoolFieldUpdateOperationsInput | boolean
    videoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    fileUrl?: NullableStringFieldUpdateOperationsInput | string | null
    setupVideoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    apkFileUrl?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ProductUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    badge?: NullableStringFieldUpdateOperationsInput | string | null
    sort?: IntFieldUpdateOperationsInput | number
    active?: BoolFieldUpdateOperationsInput | boolean
    supportsReset?: BoolFieldUpdateOperationsInput | boolean
    videoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    fileUrl?: NullableStringFieldUpdateOperationsInput | string | null
    setupVideoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    apkFileUrl?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type PlanCreateInput = {
    label: string
    price: number
    available?: boolean
    delivery?: string
    pspProductId?: string | null
    pspProductId2?: string | null
    pspProductId3?: string | null
    pspProductId4?: string | null
    pspProductId5?: string | null
    sort?: number
    product: ProductCreateNestedOneWithoutPlansInput
    stockKeys?: StockKeyCreateNestedManyWithoutPlanInput
    orders?: OrderCreateNestedManyWithoutPlanInput
  }

  export type PlanUncheckedCreateInput = {
    id?: number
    productId: number
    label: string
    price: number
    available?: boolean
    delivery?: string
    pspProductId?: string | null
    pspProductId2?: string | null
    pspProductId3?: string | null
    pspProductId4?: string | null
    pspProductId5?: string | null
    sort?: number
    stockKeys?: StockKeyUncheckedCreateNestedManyWithoutPlanInput
    orders?: OrderUncheckedCreateNestedManyWithoutPlanInput
  }

  export type PlanUpdateInput = {
    label?: StringFieldUpdateOperationsInput | string
    price?: IntFieldUpdateOperationsInput | number
    available?: BoolFieldUpdateOperationsInput | boolean
    delivery?: StringFieldUpdateOperationsInput | string
    pspProductId?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId2?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId3?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId4?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId5?: NullableStringFieldUpdateOperationsInput | string | null
    sort?: IntFieldUpdateOperationsInput | number
    product?: ProductUpdateOneRequiredWithoutPlansNestedInput
    stockKeys?: StockKeyUpdateManyWithoutPlanNestedInput
    orders?: OrderUpdateManyWithoutPlanNestedInput
  }

  export type PlanUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    productId?: IntFieldUpdateOperationsInput | number
    label?: StringFieldUpdateOperationsInput | string
    price?: IntFieldUpdateOperationsInput | number
    available?: BoolFieldUpdateOperationsInput | boolean
    delivery?: StringFieldUpdateOperationsInput | string
    pspProductId?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId2?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId3?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId4?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId5?: NullableStringFieldUpdateOperationsInput | string | null
    sort?: IntFieldUpdateOperationsInput | number
    stockKeys?: StockKeyUncheckedUpdateManyWithoutPlanNestedInput
    orders?: OrderUncheckedUpdateManyWithoutPlanNestedInput
  }

  export type PlanCreateManyInput = {
    id?: number
    productId: number
    label: string
    price: number
    available?: boolean
    delivery?: string
    pspProductId?: string | null
    pspProductId2?: string | null
    pspProductId3?: string | null
    pspProductId4?: string | null
    pspProductId5?: string | null
    sort?: number
  }

  export type PlanUpdateManyMutationInput = {
    label?: StringFieldUpdateOperationsInput | string
    price?: IntFieldUpdateOperationsInput | number
    available?: BoolFieldUpdateOperationsInput | boolean
    delivery?: StringFieldUpdateOperationsInput | string
    pspProductId?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId2?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId3?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId4?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId5?: NullableStringFieldUpdateOperationsInput | string | null
    sort?: IntFieldUpdateOperationsInput | number
  }

  export type PlanUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    productId?: IntFieldUpdateOperationsInput | number
    label?: StringFieldUpdateOperationsInput | string
    price?: IntFieldUpdateOperationsInput | number
    available?: BoolFieldUpdateOperationsInput | boolean
    delivery?: StringFieldUpdateOperationsInput | string
    pspProductId?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId2?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId3?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId4?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId5?: NullableStringFieldUpdateOperationsInput | string | null
    sort?: IntFieldUpdateOperationsInput | number
  }

  export type StockKeyCreateInput = {
    value: string
    status?: string
    orderId?: number | null
    createdAt?: Date | string
    plan: PlanCreateNestedOneWithoutStockKeysInput
  }

  export type StockKeyUncheckedCreateInput = {
    id?: number
    planId: number
    value: string
    status?: string
    orderId?: number | null
    createdAt?: Date | string
  }

  export type StockKeyUpdateInput = {
    value?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    orderId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    plan?: PlanUpdateOneRequiredWithoutStockKeysNestedInput
  }

  export type StockKeyUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    planId?: IntFieldUpdateOperationsInput | number
    value?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    orderId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StockKeyCreateManyInput = {
    id?: number
    planId: number
    value: string
    status?: string
    orderId?: number | null
    createdAt?: Date | string
  }

  export type StockKeyUpdateManyMutationInput = {
    value?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    orderId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StockKeyUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    planId?: IntFieldUpdateOperationsInput | number
    value?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    orderId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderCreateInput = {
    productName: string
    planLabel: string
    amount: number
    method: string
    status?: string
    licenseKey?: string | null
    gatewayRef?: string | null
    pspServer?: number
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutOrdersInput
    plan?: PlanCreateNestedOneWithoutOrdersInput
  }

  export type OrderUncheckedCreateInput = {
    id?: number
    userId: number
    planId?: number | null
    productName: string
    planLabel: string
    amount: number
    method: string
    status?: string
    licenseKey?: string | null
    gatewayRef?: string | null
    pspServer?: number
    createdAt?: Date | string
  }

  export type OrderUpdateInput = {
    productName?: StringFieldUpdateOperationsInput | string
    planLabel?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    method?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    licenseKey?: NullableStringFieldUpdateOperationsInput | string | null
    gatewayRef?: NullableStringFieldUpdateOperationsInput | string | null
    pspServer?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutOrdersNestedInput
    plan?: PlanUpdateOneWithoutOrdersNestedInput
  }

  export type OrderUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    planId?: NullableIntFieldUpdateOperationsInput | number | null
    productName?: StringFieldUpdateOperationsInput | string
    planLabel?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    method?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    licenseKey?: NullableStringFieldUpdateOperationsInput | string | null
    gatewayRef?: NullableStringFieldUpdateOperationsInput | string | null
    pspServer?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderCreateManyInput = {
    id?: number
    userId: number
    planId?: number | null
    productName: string
    planLabel: string
    amount: number
    method: string
    status?: string
    licenseKey?: string | null
    gatewayRef?: string | null
    pspServer?: number
    createdAt?: Date | string
  }

  export type OrderUpdateManyMutationInput = {
    productName?: StringFieldUpdateOperationsInput | string
    planLabel?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    method?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    licenseKey?: NullableStringFieldUpdateOperationsInput | string | null
    gatewayRef?: NullableStringFieldUpdateOperationsInput | string | null
    pspServer?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    planId?: NullableIntFieldUpdateOperationsInput | number | null
    productName?: StringFieldUpdateOperationsInput | string
    planLabel?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    method?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    licenseKey?: NullableStringFieldUpdateOperationsInput | string | null
    gatewayRef?: NullableStringFieldUpdateOperationsInput | string | null
    pspServer?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LicenseKeyCreateInput = {
    orderId: number
    productName: string
    planLabel: string
    keyValue: string
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutLicenseKeysInput
  }

  export type LicenseKeyUncheckedCreateInput = {
    id?: number
    userId: number
    orderId: number
    productName: string
    planLabel: string
    keyValue: string
    createdAt?: Date | string
  }

  export type LicenseKeyUpdateInput = {
    orderId?: IntFieldUpdateOperationsInput | number
    productName?: StringFieldUpdateOperationsInput | string
    planLabel?: StringFieldUpdateOperationsInput | string
    keyValue?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutLicenseKeysNestedInput
  }

  export type LicenseKeyUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    orderId?: IntFieldUpdateOperationsInput | number
    productName?: StringFieldUpdateOperationsInput | string
    planLabel?: StringFieldUpdateOperationsInput | string
    keyValue?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LicenseKeyCreateManyInput = {
    id?: number
    userId: number
    orderId: number
    productName: string
    planLabel: string
    keyValue: string
    createdAt?: Date | string
  }

  export type LicenseKeyUpdateManyMutationInput = {
    orderId?: IntFieldUpdateOperationsInput | number
    productName?: StringFieldUpdateOperationsInput | string
    planLabel?: StringFieldUpdateOperationsInput | string
    keyValue?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LicenseKeyUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    orderId?: IntFieldUpdateOperationsInput | number
    productName?: StringFieldUpdateOperationsInput | string
    planLabel?: StringFieldUpdateOperationsInput | string
    keyValue?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WalletTxCreateInput = {
    type: string
    amount: number
    note?: string | null
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutWalletTxsInput
  }

  export type WalletTxUncheckedCreateInput = {
    id?: number
    userId: number
    type: string
    amount: number
    note?: string | null
    createdAt?: Date | string
  }

  export type WalletTxUpdateInput = {
    type?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    note?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutWalletTxsNestedInput
  }

  export type WalletTxUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    note?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WalletTxCreateManyInput = {
    id?: number
    userId: number
    type: string
    amount: number
    note?: string | null
    createdAt?: Date | string
  }

  export type WalletTxUpdateManyMutationInput = {
    type?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    note?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WalletTxUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    note?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TutorialCreateInput = {
    name: string
    description: string
    image: string
    videoUrl?: string
    downloads?: string
    sort?: number
  }

  export type TutorialUncheckedCreateInput = {
    id?: number
    name: string
    description: string
    image: string
    videoUrl?: string
    downloads?: string
    sort?: number
  }

  export type TutorialUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    videoUrl?: StringFieldUpdateOperationsInput | string
    downloads?: StringFieldUpdateOperationsInput | string
    sort?: IntFieldUpdateOperationsInput | number
  }

  export type TutorialUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    videoUrl?: StringFieldUpdateOperationsInput | string
    downloads?: StringFieldUpdateOperationsInput | string
    sort?: IntFieldUpdateOperationsInput | number
  }

  export type TutorialCreateManyInput = {
    id?: number
    name: string
    description: string
    image: string
    videoUrl?: string
    downloads?: string
    sort?: number
  }

  export type TutorialUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    videoUrl?: StringFieldUpdateOperationsInput | string
    downloads?: StringFieldUpdateOperationsInput | string
    sort?: IntFieldUpdateOperationsInput | number
  }

  export type TutorialUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    videoUrl?: StringFieldUpdateOperationsInput | string
    downloads?: StringFieldUpdateOperationsInput | string
    sort?: IntFieldUpdateOperationsInput | number
  }

  export type TopBuyerCreateInput = {
    name: string
    orders: number
    spent: number
    sort?: number
  }

  export type TopBuyerUncheckedCreateInput = {
    id?: number
    name: string
    orders: number
    spent: number
    sort?: number
  }

  export type TopBuyerUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    orders?: IntFieldUpdateOperationsInput | number
    spent?: IntFieldUpdateOperationsInput | number
    sort?: IntFieldUpdateOperationsInput | number
  }

  export type TopBuyerUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    orders?: IntFieldUpdateOperationsInput | number
    spent?: IntFieldUpdateOperationsInput | number
    sort?: IntFieldUpdateOperationsInput | number
  }

  export type TopBuyerCreateManyInput = {
    id?: number
    name: string
    orders: number
    spent: number
    sort?: number
  }

  export type TopBuyerUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    orders?: IntFieldUpdateOperationsInput | number
    spent?: IntFieldUpdateOperationsInput | number
    sort?: IntFieldUpdateOperationsInput | number
  }

  export type TopBuyerUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    orders?: IntFieldUpdateOperationsInput | number
    spent?: IntFieldUpdateOperationsInput | number
    sort?: IntFieldUpdateOperationsInput | number
  }

  export type SettingCreateInput = {
    key: string
    value: string
  }

  export type SettingUncheckedCreateInput = {
    key: string
    value: string
  }

  export type SettingUpdateInput = {
    key?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
  }

  export type SettingUncheckedUpdateInput = {
    key?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
  }

  export type SettingCreateManyInput = {
    key: string
    value: string
  }

  export type SettingUpdateManyMutationInput = {
    key?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
  }

  export type SettingUncheckedUpdateManyInput = {
    key?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
  }

  export type KeyResetCreateInput = {
    productId: number
    keyValue: string
    userId?: number | null
    createdAt?: Date | string
  }

  export type KeyResetUncheckedCreateInput = {
    id?: number
    productId: number
    keyValue: string
    userId?: number | null
    createdAt?: Date | string
  }

  export type KeyResetUpdateInput = {
    productId?: IntFieldUpdateOperationsInput | number
    keyValue?: StringFieldUpdateOperationsInput | string
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KeyResetUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    productId?: IntFieldUpdateOperationsInput | number
    keyValue?: StringFieldUpdateOperationsInput | string
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KeyResetCreateManyInput = {
    id?: number
    productId: number
    keyValue: string
    userId?: number | null
    createdAt?: Date | string
  }

  export type KeyResetUpdateManyMutationInput = {
    productId?: IntFieldUpdateOperationsInput | number
    keyValue?: StringFieldUpdateOperationsInput | string
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KeyResetUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    productId?: IntFieldUpdateOperationsInput | number
    keyValue?: StringFieldUpdateOperationsInput | string
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentIntentCreateInput = {
    userId: number
    kind: string
    amount: number
    status?: string
    gatewayRef?: string | null
    createdAt?: Date | string
  }

  export type PaymentIntentUncheckedCreateInput = {
    id?: number
    userId: number
    kind: string
    amount: number
    status?: string
    gatewayRef?: string | null
    createdAt?: Date | string
  }

  export type PaymentIntentUpdateInput = {
    userId?: IntFieldUpdateOperationsInput | number
    kind?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    gatewayRef?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentIntentUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    kind?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    gatewayRef?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentIntentCreateManyInput = {
    id?: number
    userId: number
    kind: string
    amount: number
    status?: string
    gatewayRef?: string | null
    createdAt?: Date | string
  }

  export type PaymentIntentUpdateManyMutationInput = {
    userId?: IntFieldUpdateOperationsInput | number
    kind?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    gatewayRef?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentIntentUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    kind?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    gatewayRef?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CouponCreateInput = {
    code: string
    type?: string
    value: number
    maxUses?: number
    usedCount?: number
    active?: boolean
    createdAt?: Date | string
  }

  export type CouponUncheckedCreateInput = {
    id?: number
    code: string
    type?: string
    value: number
    maxUses?: number
    usedCount?: number
    active?: boolean
    createdAt?: Date | string
  }

  export type CouponUpdateInput = {
    code?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    value?: IntFieldUpdateOperationsInput | number
    maxUses?: IntFieldUpdateOperationsInput | number
    usedCount?: IntFieldUpdateOperationsInput | number
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CouponUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    value?: IntFieldUpdateOperationsInput | number
    maxUses?: IntFieldUpdateOperationsInput | number
    usedCount?: IntFieldUpdateOperationsInput | number
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CouponCreateManyInput = {
    id?: number
    code: string
    type?: string
    value: number
    maxUses?: number
    usedCount?: number
    active?: boolean
    createdAt?: Date | string
  }

  export type CouponUpdateManyMutationInput = {
    code?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    value?: IntFieldUpdateOperationsInput | number
    maxUses?: IntFieldUpdateOperationsInput | number
    usedCount?: IntFieldUpdateOperationsInput | number
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CouponUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    value?: IntFieldUpdateOperationsInput | number
    maxUses?: IntFieldUpdateOperationsInput | number
    usedCount?: IntFieldUpdateOperationsInput | number
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BannedEmailCreateInput = {
    email: string
    reason?: string | null
    createdAt?: Date | string
  }

  export type BannedEmailUncheckedCreateInput = {
    id?: number
    email: string
    reason?: string | null
    createdAt?: Date | string
  }

  export type BannedEmailUpdateInput = {
    email?: StringFieldUpdateOperationsInput | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BannedEmailUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BannedEmailCreateManyInput = {
    id?: number
    email: string
    reason?: string | null
    createdAt?: Date | string
  }

  export type BannedEmailUpdateManyMutationInput = {
    email?: StringFieldUpdateOperationsInput | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BannedEmailUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TempMailBackupCreateInput = {
    address: string
    token: string
    sitesJson?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TempMailBackupUncheckedCreateInput = {
    id?: number
    address: string
    token: string
    sitesJson?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TempMailBackupUpdateInput = {
    address?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    sitesJson?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TempMailBackupUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    address?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    sitesJson?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TempMailBackupCreateManyInput = {
    id?: number
    address: string
    token: string
    sitesJson?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TempMailBackupUpdateManyMutationInput = {
    address?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    sitesJson?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TempMailBackupUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    address?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    sitesJson?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type StringNullableListFilter<$PrismaModel = never> = {
    equals?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    has?: string | StringFieldRefInput<$PrismaModel> | null
    hasEvery?: string[] | ListStringFieldRefInput<$PrismaModel>
    hasSome?: string[] | ListStringFieldRefInput<$PrismaModel>
    isEmpty?: boolean
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type OrderListRelationFilter = {
    every?: OrderWhereInput
    some?: OrderWhereInput
    none?: OrderWhereInput
  }

  export type LicenseKeyListRelationFilter = {
    every?: LicenseKeyWhereInput
    some?: LicenseKeyWhereInput
    none?: LicenseKeyWhereInput
  }

  export type WalletTxListRelationFilter = {
    every?: WalletTxWhereInput
    some?: WalletTxWhereInput
    none?: WalletTxWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type OrderOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type LicenseKeyOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type WalletTxOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    googleId?: SortOrder
    gender?: SortOrder
    avatarUrl?: SortOrder
    role?: SortOrder
    adminPerms?: SortOrder
    walletBalance?: SortOrder
    createdAt?: SortOrder
  }

  export type UserAvgOrderByAggregateInput = {
    id?: SortOrder
    walletBalance?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    googleId?: SortOrder
    gender?: SortOrder
    avatarUrl?: SortOrder
    role?: SortOrder
    walletBalance?: SortOrder
    createdAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    googleId?: SortOrder
    gender?: SortOrder
    avatarUrl?: SortOrder
    role?: SortOrder
    walletBalance?: SortOrder
    createdAt?: SortOrder
  }

  export type UserSumOrderByAggregateInput = {
    id?: SortOrder
    walletBalance?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type PlanListRelationFilter = {
    every?: PlanWhereInput
    some?: PlanWhereInput
    none?: PlanWhereInput
  }

  export type PlanOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProductCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    category?: SortOrder
    image?: SortOrder
    badge?: SortOrder
    sort?: SortOrder
    active?: SortOrder
    supportsReset?: SortOrder
    videoUrl?: SortOrder
    fileUrl?: SortOrder
    setupVideoUrl?: SortOrder
    apkFileUrl?: SortOrder
  }

  export type ProductAvgOrderByAggregateInput = {
    id?: SortOrder
    sort?: SortOrder
  }

  export type ProductMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    category?: SortOrder
    image?: SortOrder
    badge?: SortOrder
    sort?: SortOrder
    active?: SortOrder
    supportsReset?: SortOrder
    videoUrl?: SortOrder
    fileUrl?: SortOrder
    setupVideoUrl?: SortOrder
    apkFileUrl?: SortOrder
  }

  export type ProductMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    category?: SortOrder
    image?: SortOrder
    badge?: SortOrder
    sort?: SortOrder
    active?: SortOrder
    supportsReset?: SortOrder
    videoUrl?: SortOrder
    fileUrl?: SortOrder
    setupVideoUrl?: SortOrder
    apkFileUrl?: SortOrder
  }

  export type ProductSumOrderByAggregateInput = {
    id?: SortOrder
    sort?: SortOrder
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type ProductScalarRelationFilter = {
    is?: ProductWhereInput
    isNot?: ProductWhereInput
  }

  export type StockKeyListRelationFilter = {
    every?: StockKeyWhereInput
    some?: StockKeyWhereInput
    none?: StockKeyWhereInput
  }

  export type StockKeyOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PlanCountOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    label?: SortOrder
    price?: SortOrder
    available?: SortOrder
    delivery?: SortOrder
    pspProductId?: SortOrder
    pspProductId2?: SortOrder
    pspProductId3?: SortOrder
    pspProductId4?: SortOrder
    pspProductId5?: SortOrder
    sort?: SortOrder
  }

  export type PlanAvgOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    price?: SortOrder
    sort?: SortOrder
  }

  export type PlanMaxOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    label?: SortOrder
    price?: SortOrder
    available?: SortOrder
    delivery?: SortOrder
    pspProductId?: SortOrder
    pspProductId2?: SortOrder
    pspProductId3?: SortOrder
    pspProductId4?: SortOrder
    pspProductId5?: SortOrder
    sort?: SortOrder
  }

  export type PlanMinOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    label?: SortOrder
    price?: SortOrder
    available?: SortOrder
    delivery?: SortOrder
    pspProductId?: SortOrder
    pspProductId2?: SortOrder
    pspProductId3?: SortOrder
    pspProductId4?: SortOrder
    pspProductId5?: SortOrder
    sort?: SortOrder
  }

  export type PlanSumOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    price?: SortOrder
    sort?: SortOrder
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type PlanScalarRelationFilter = {
    is?: PlanWhereInput
    isNot?: PlanWhereInput
  }

  export type StockKeyCountOrderByAggregateInput = {
    id?: SortOrder
    planId?: SortOrder
    value?: SortOrder
    status?: SortOrder
    orderId?: SortOrder
    createdAt?: SortOrder
  }

  export type StockKeyAvgOrderByAggregateInput = {
    id?: SortOrder
    planId?: SortOrder
    orderId?: SortOrder
  }

  export type StockKeyMaxOrderByAggregateInput = {
    id?: SortOrder
    planId?: SortOrder
    value?: SortOrder
    status?: SortOrder
    orderId?: SortOrder
    createdAt?: SortOrder
  }

  export type StockKeyMinOrderByAggregateInput = {
    id?: SortOrder
    planId?: SortOrder
    value?: SortOrder
    status?: SortOrder
    orderId?: SortOrder
    createdAt?: SortOrder
  }

  export type StockKeySumOrderByAggregateInput = {
    id?: SortOrder
    planId?: SortOrder
    orderId?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type PlanNullableScalarRelationFilter = {
    is?: PlanWhereInput | null
    isNot?: PlanWhereInput | null
  }

  export type OrderCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    planId?: SortOrder
    productName?: SortOrder
    planLabel?: SortOrder
    amount?: SortOrder
    method?: SortOrder
    status?: SortOrder
    licenseKey?: SortOrder
    gatewayRef?: SortOrder
    pspServer?: SortOrder
    createdAt?: SortOrder
  }

  export type OrderAvgOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    planId?: SortOrder
    amount?: SortOrder
    pspServer?: SortOrder
  }

  export type OrderMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    planId?: SortOrder
    productName?: SortOrder
    planLabel?: SortOrder
    amount?: SortOrder
    method?: SortOrder
    status?: SortOrder
    licenseKey?: SortOrder
    gatewayRef?: SortOrder
    pspServer?: SortOrder
    createdAt?: SortOrder
  }

  export type OrderMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    planId?: SortOrder
    productName?: SortOrder
    planLabel?: SortOrder
    amount?: SortOrder
    method?: SortOrder
    status?: SortOrder
    licenseKey?: SortOrder
    gatewayRef?: SortOrder
    pspServer?: SortOrder
    createdAt?: SortOrder
  }

  export type OrderSumOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    planId?: SortOrder
    amount?: SortOrder
    pspServer?: SortOrder
  }

  export type LicenseKeyCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    orderId?: SortOrder
    productName?: SortOrder
    planLabel?: SortOrder
    keyValue?: SortOrder
    createdAt?: SortOrder
  }

  export type LicenseKeyAvgOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    orderId?: SortOrder
  }

  export type LicenseKeyMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    orderId?: SortOrder
    productName?: SortOrder
    planLabel?: SortOrder
    keyValue?: SortOrder
    createdAt?: SortOrder
  }

  export type LicenseKeyMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    orderId?: SortOrder
    productName?: SortOrder
    planLabel?: SortOrder
    keyValue?: SortOrder
    createdAt?: SortOrder
  }

  export type LicenseKeySumOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    orderId?: SortOrder
  }

  export type WalletTxCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    type?: SortOrder
    amount?: SortOrder
    note?: SortOrder
    createdAt?: SortOrder
  }

  export type WalletTxAvgOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    amount?: SortOrder
  }

  export type WalletTxMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    type?: SortOrder
    amount?: SortOrder
    note?: SortOrder
    createdAt?: SortOrder
  }

  export type WalletTxMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    type?: SortOrder
    amount?: SortOrder
    note?: SortOrder
    createdAt?: SortOrder
  }

  export type WalletTxSumOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    amount?: SortOrder
  }

  export type TutorialCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    image?: SortOrder
    videoUrl?: SortOrder
    downloads?: SortOrder
    sort?: SortOrder
  }

  export type TutorialAvgOrderByAggregateInput = {
    id?: SortOrder
    sort?: SortOrder
  }

  export type TutorialMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    image?: SortOrder
    videoUrl?: SortOrder
    downloads?: SortOrder
    sort?: SortOrder
  }

  export type TutorialMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    image?: SortOrder
    videoUrl?: SortOrder
    downloads?: SortOrder
    sort?: SortOrder
  }

  export type TutorialSumOrderByAggregateInput = {
    id?: SortOrder
    sort?: SortOrder
  }

  export type TopBuyerCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    orders?: SortOrder
    spent?: SortOrder
    sort?: SortOrder
  }

  export type TopBuyerAvgOrderByAggregateInput = {
    id?: SortOrder
    orders?: SortOrder
    spent?: SortOrder
    sort?: SortOrder
  }

  export type TopBuyerMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    orders?: SortOrder
    spent?: SortOrder
    sort?: SortOrder
  }

  export type TopBuyerMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    orders?: SortOrder
    spent?: SortOrder
    sort?: SortOrder
  }

  export type TopBuyerSumOrderByAggregateInput = {
    id?: SortOrder
    orders?: SortOrder
    spent?: SortOrder
    sort?: SortOrder
  }

  export type SettingCountOrderByAggregateInput = {
    key?: SortOrder
    value?: SortOrder
  }

  export type SettingMaxOrderByAggregateInput = {
    key?: SortOrder
    value?: SortOrder
  }

  export type SettingMinOrderByAggregateInput = {
    key?: SortOrder
    value?: SortOrder
  }

  export type KeyResetCountOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    keyValue?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
  }

  export type KeyResetAvgOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    userId?: SortOrder
  }

  export type KeyResetMaxOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    keyValue?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
  }

  export type KeyResetMinOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    keyValue?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
  }

  export type KeyResetSumOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    userId?: SortOrder
  }

  export type PaymentIntentCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    kind?: SortOrder
    amount?: SortOrder
    status?: SortOrder
    gatewayRef?: SortOrder
    createdAt?: SortOrder
  }

  export type PaymentIntentAvgOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    amount?: SortOrder
  }

  export type PaymentIntentMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    kind?: SortOrder
    amount?: SortOrder
    status?: SortOrder
    gatewayRef?: SortOrder
    createdAt?: SortOrder
  }

  export type PaymentIntentMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    kind?: SortOrder
    amount?: SortOrder
    status?: SortOrder
    gatewayRef?: SortOrder
    createdAt?: SortOrder
  }

  export type PaymentIntentSumOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    amount?: SortOrder
  }

  export type CouponCountOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    type?: SortOrder
    value?: SortOrder
    maxUses?: SortOrder
    usedCount?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
  }

  export type CouponAvgOrderByAggregateInput = {
    id?: SortOrder
    value?: SortOrder
    maxUses?: SortOrder
    usedCount?: SortOrder
  }

  export type CouponMaxOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    type?: SortOrder
    value?: SortOrder
    maxUses?: SortOrder
    usedCount?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
  }

  export type CouponMinOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    type?: SortOrder
    value?: SortOrder
    maxUses?: SortOrder
    usedCount?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
  }

  export type CouponSumOrderByAggregateInput = {
    id?: SortOrder
    value?: SortOrder
    maxUses?: SortOrder
    usedCount?: SortOrder
  }

  export type BannedEmailCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    reason?: SortOrder
    createdAt?: SortOrder
  }

  export type BannedEmailAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type BannedEmailMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    reason?: SortOrder
    createdAt?: SortOrder
  }

  export type BannedEmailMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    reason?: SortOrder
    createdAt?: SortOrder
  }

  export type BannedEmailSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type TempMailBackupCountOrderByAggregateInput = {
    id?: SortOrder
    address?: SortOrder
    token?: SortOrder
    sitesJson?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TempMailBackupAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type TempMailBackupMaxOrderByAggregateInput = {
    id?: SortOrder
    address?: SortOrder
    token?: SortOrder
    sitesJson?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TempMailBackupMinOrderByAggregateInput = {
    id?: SortOrder
    address?: SortOrder
    token?: SortOrder
    sitesJson?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TempMailBackupSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type UserCreateadminPermsInput = {
    set: string[]
  }

  export type OrderCreateNestedManyWithoutUserInput = {
    create?: XOR<OrderCreateWithoutUserInput, OrderUncheckedCreateWithoutUserInput> | OrderCreateWithoutUserInput[] | OrderUncheckedCreateWithoutUserInput[]
    connectOrCreate?: OrderCreateOrConnectWithoutUserInput | OrderCreateOrConnectWithoutUserInput[]
    createMany?: OrderCreateManyUserInputEnvelope
    connect?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
  }

  export type LicenseKeyCreateNestedManyWithoutUserInput = {
    create?: XOR<LicenseKeyCreateWithoutUserInput, LicenseKeyUncheckedCreateWithoutUserInput> | LicenseKeyCreateWithoutUserInput[] | LicenseKeyUncheckedCreateWithoutUserInput[]
    connectOrCreate?: LicenseKeyCreateOrConnectWithoutUserInput | LicenseKeyCreateOrConnectWithoutUserInput[]
    createMany?: LicenseKeyCreateManyUserInputEnvelope
    connect?: LicenseKeyWhereUniqueInput | LicenseKeyWhereUniqueInput[]
  }

  export type WalletTxCreateNestedManyWithoutUserInput = {
    create?: XOR<WalletTxCreateWithoutUserInput, WalletTxUncheckedCreateWithoutUserInput> | WalletTxCreateWithoutUserInput[] | WalletTxUncheckedCreateWithoutUserInput[]
    connectOrCreate?: WalletTxCreateOrConnectWithoutUserInput | WalletTxCreateOrConnectWithoutUserInput[]
    createMany?: WalletTxCreateManyUserInputEnvelope
    connect?: WalletTxWhereUniqueInput | WalletTxWhereUniqueInput[]
  }

  export type OrderUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<OrderCreateWithoutUserInput, OrderUncheckedCreateWithoutUserInput> | OrderCreateWithoutUserInput[] | OrderUncheckedCreateWithoutUserInput[]
    connectOrCreate?: OrderCreateOrConnectWithoutUserInput | OrderCreateOrConnectWithoutUserInput[]
    createMany?: OrderCreateManyUserInputEnvelope
    connect?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
  }

  export type LicenseKeyUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<LicenseKeyCreateWithoutUserInput, LicenseKeyUncheckedCreateWithoutUserInput> | LicenseKeyCreateWithoutUserInput[] | LicenseKeyUncheckedCreateWithoutUserInput[]
    connectOrCreate?: LicenseKeyCreateOrConnectWithoutUserInput | LicenseKeyCreateOrConnectWithoutUserInput[]
    createMany?: LicenseKeyCreateManyUserInputEnvelope
    connect?: LicenseKeyWhereUniqueInput | LicenseKeyWhereUniqueInput[]
  }

  export type WalletTxUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<WalletTxCreateWithoutUserInput, WalletTxUncheckedCreateWithoutUserInput> | WalletTxCreateWithoutUserInput[] | WalletTxUncheckedCreateWithoutUserInput[]
    connectOrCreate?: WalletTxCreateOrConnectWithoutUserInput | WalletTxCreateOrConnectWithoutUserInput[]
    createMany?: WalletTxCreateManyUserInputEnvelope
    connect?: WalletTxWhereUniqueInput | WalletTxWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type UserUpdateadminPermsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type OrderUpdateManyWithoutUserNestedInput = {
    create?: XOR<OrderCreateWithoutUserInput, OrderUncheckedCreateWithoutUserInput> | OrderCreateWithoutUserInput[] | OrderUncheckedCreateWithoutUserInput[]
    connectOrCreate?: OrderCreateOrConnectWithoutUserInput | OrderCreateOrConnectWithoutUserInput[]
    upsert?: OrderUpsertWithWhereUniqueWithoutUserInput | OrderUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: OrderCreateManyUserInputEnvelope
    set?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    disconnect?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    delete?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    connect?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    update?: OrderUpdateWithWhereUniqueWithoutUserInput | OrderUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: OrderUpdateManyWithWhereWithoutUserInput | OrderUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: OrderScalarWhereInput | OrderScalarWhereInput[]
  }

  export type LicenseKeyUpdateManyWithoutUserNestedInput = {
    create?: XOR<LicenseKeyCreateWithoutUserInput, LicenseKeyUncheckedCreateWithoutUserInput> | LicenseKeyCreateWithoutUserInput[] | LicenseKeyUncheckedCreateWithoutUserInput[]
    connectOrCreate?: LicenseKeyCreateOrConnectWithoutUserInput | LicenseKeyCreateOrConnectWithoutUserInput[]
    upsert?: LicenseKeyUpsertWithWhereUniqueWithoutUserInput | LicenseKeyUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: LicenseKeyCreateManyUserInputEnvelope
    set?: LicenseKeyWhereUniqueInput | LicenseKeyWhereUniqueInput[]
    disconnect?: LicenseKeyWhereUniqueInput | LicenseKeyWhereUniqueInput[]
    delete?: LicenseKeyWhereUniqueInput | LicenseKeyWhereUniqueInput[]
    connect?: LicenseKeyWhereUniqueInput | LicenseKeyWhereUniqueInput[]
    update?: LicenseKeyUpdateWithWhereUniqueWithoutUserInput | LicenseKeyUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: LicenseKeyUpdateManyWithWhereWithoutUserInput | LicenseKeyUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: LicenseKeyScalarWhereInput | LicenseKeyScalarWhereInput[]
  }

  export type WalletTxUpdateManyWithoutUserNestedInput = {
    create?: XOR<WalletTxCreateWithoutUserInput, WalletTxUncheckedCreateWithoutUserInput> | WalletTxCreateWithoutUserInput[] | WalletTxUncheckedCreateWithoutUserInput[]
    connectOrCreate?: WalletTxCreateOrConnectWithoutUserInput | WalletTxCreateOrConnectWithoutUserInput[]
    upsert?: WalletTxUpsertWithWhereUniqueWithoutUserInput | WalletTxUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: WalletTxCreateManyUserInputEnvelope
    set?: WalletTxWhereUniqueInput | WalletTxWhereUniqueInput[]
    disconnect?: WalletTxWhereUniqueInput | WalletTxWhereUniqueInput[]
    delete?: WalletTxWhereUniqueInput | WalletTxWhereUniqueInput[]
    connect?: WalletTxWhereUniqueInput | WalletTxWhereUniqueInput[]
    update?: WalletTxUpdateWithWhereUniqueWithoutUserInput | WalletTxUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: WalletTxUpdateManyWithWhereWithoutUserInput | WalletTxUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: WalletTxScalarWhereInput | WalletTxScalarWhereInput[]
  }

  export type OrderUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<OrderCreateWithoutUserInput, OrderUncheckedCreateWithoutUserInput> | OrderCreateWithoutUserInput[] | OrderUncheckedCreateWithoutUserInput[]
    connectOrCreate?: OrderCreateOrConnectWithoutUserInput | OrderCreateOrConnectWithoutUserInput[]
    upsert?: OrderUpsertWithWhereUniqueWithoutUserInput | OrderUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: OrderCreateManyUserInputEnvelope
    set?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    disconnect?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    delete?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    connect?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    update?: OrderUpdateWithWhereUniqueWithoutUserInput | OrderUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: OrderUpdateManyWithWhereWithoutUserInput | OrderUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: OrderScalarWhereInput | OrderScalarWhereInput[]
  }

  export type LicenseKeyUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<LicenseKeyCreateWithoutUserInput, LicenseKeyUncheckedCreateWithoutUserInput> | LicenseKeyCreateWithoutUserInput[] | LicenseKeyUncheckedCreateWithoutUserInput[]
    connectOrCreate?: LicenseKeyCreateOrConnectWithoutUserInput | LicenseKeyCreateOrConnectWithoutUserInput[]
    upsert?: LicenseKeyUpsertWithWhereUniqueWithoutUserInput | LicenseKeyUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: LicenseKeyCreateManyUserInputEnvelope
    set?: LicenseKeyWhereUniqueInput | LicenseKeyWhereUniqueInput[]
    disconnect?: LicenseKeyWhereUniqueInput | LicenseKeyWhereUniqueInput[]
    delete?: LicenseKeyWhereUniqueInput | LicenseKeyWhereUniqueInput[]
    connect?: LicenseKeyWhereUniqueInput | LicenseKeyWhereUniqueInput[]
    update?: LicenseKeyUpdateWithWhereUniqueWithoutUserInput | LicenseKeyUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: LicenseKeyUpdateManyWithWhereWithoutUserInput | LicenseKeyUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: LicenseKeyScalarWhereInput | LicenseKeyScalarWhereInput[]
  }

  export type WalletTxUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<WalletTxCreateWithoutUserInput, WalletTxUncheckedCreateWithoutUserInput> | WalletTxCreateWithoutUserInput[] | WalletTxUncheckedCreateWithoutUserInput[]
    connectOrCreate?: WalletTxCreateOrConnectWithoutUserInput | WalletTxCreateOrConnectWithoutUserInput[]
    upsert?: WalletTxUpsertWithWhereUniqueWithoutUserInput | WalletTxUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: WalletTxCreateManyUserInputEnvelope
    set?: WalletTxWhereUniqueInput | WalletTxWhereUniqueInput[]
    disconnect?: WalletTxWhereUniqueInput | WalletTxWhereUniqueInput[]
    delete?: WalletTxWhereUniqueInput | WalletTxWhereUniqueInput[]
    connect?: WalletTxWhereUniqueInput | WalletTxWhereUniqueInput[]
    update?: WalletTxUpdateWithWhereUniqueWithoutUserInput | WalletTxUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: WalletTxUpdateManyWithWhereWithoutUserInput | WalletTxUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: WalletTxScalarWhereInput | WalletTxScalarWhereInput[]
  }

  export type PlanCreateNestedManyWithoutProductInput = {
    create?: XOR<PlanCreateWithoutProductInput, PlanUncheckedCreateWithoutProductInput> | PlanCreateWithoutProductInput[] | PlanUncheckedCreateWithoutProductInput[]
    connectOrCreate?: PlanCreateOrConnectWithoutProductInput | PlanCreateOrConnectWithoutProductInput[]
    createMany?: PlanCreateManyProductInputEnvelope
    connect?: PlanWhereUniqueInput | PlanWhereUniqueInput[]
  }

  export type PlanUncheckedCreateNestedManyWithoutProductInput = {
    create?: XOR<PlanCreateWithoutProductInput, PlanUncheckedCreateWithoutProductInput> | PlanCreateWithoutProductInput[] | PlanUncheckedCreateWithoutProductInput[]
    connectOrCreate?: PlanCreateOrConnectWithoutProductInput | PlanCreateOrConnectWithoutProductInput[]
    createMany?: PlanCreateManyProductInputEnvelope
    connect?: PlanWhereUniqueInput | PlanWhereUniqueInput[]
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type PlanUpdateManyWithoutProductNestedInput = {
    create?: XOR<PlanCreateWithoutProductInput, PlanUncheckedCreateWithoutProductInput> | PlanCreateWithoutProductInput[] | PlanUncheckedCreateWithoutProductInput[]
    connectOrCreate?: PlanCreateOrConnectWithoutProductInput | PlanCreateOrConnectWithoutProductInput[]
    upsert?: PlanUpsertWithWhereUniqueWithoutProductInput | PlanUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: PlanCreateManyProductInputEnvelope
    set?: PlanWhereUniqueInput | PlanWhereUniqueInput[]
    disconnect?: PlanWhereUniqueInput | PlanWhereUniqueInput[]
    delete?: PlanWhereUniqueInput | PlanWhereUniqueInput[]
    connect?: PlanWhereUniqueInput | PlanWhereUniqueInput[]
    update?: PlanUpdateWithWhereUniqueWithoutProductInput | PlanUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: PlanUpdateManyWithWhereWithoutProductInput | PlanUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: PlanScalarWhereInput | PlanScalarWhereInput[]
  }

  export type PlanUncheckedUpdateManyWithoutProductNestedInput = {
    create?: XOR<PlanCreateWithoutProductInput, PlanUncheckedCreateWithoutProductInput> | PlanCreateWithoutProductInput[] | PlanUncheckedCreateWithoutProductInput[]
    connectOrCreate?: PlanCreateOrConnectWithoutProductInput | PlanCreateOrConnectWithoutProductInput[]
    upsert?: PlanUpsertWithWhereUniqueWithoutProductInput | PlanUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: PlanCreateManyProductInputEnvelope
    set?: PlanWhereUniqueInput | PlanWhereUniqueInput[]
    disconnect?: PlanWhereUniqueInput | PlanWhereUniqueInput[]
    delete?: PlanWhereUniqueInput | PlanWhereUniqueInput[]
    connect?: PlanWhereUniqueInput | PlanWhereUniqueInput[]
    update?: PlanUpdateWithWhereUniqueWithoutProductInput | PlanUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: PlanUpdateManyWithWhereWithoutProductInput | PlanUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: PlanScalarWhereInput | PlanScalarWhereInput[]
  }

  export type ProductCreateNestedOneWithoutPlansInput = {
    create?: XOR<ProductCreateWithoutPlansInput, ProductUncheckedCreateWithoutPlansInput>
    connectOrCreate?: ProductCreateOrConnectWithoutPlansInput
    connect?: ProductWhereUniqueInput
  }

  export type StockKeyCreateNestedManyWithoutPlanInput = {
    create?: XOR<StockKeyCreateWithoutPlanInput, StockKeyUncheckedCreateWithoutPlanInput> | StockKeyCreateWithoutPlanInput[] | StockKeyUncheckedCreateWithoutPlanInput[]
    connectOrCreate?: StockKeyCreateOrConnectWithoutPlanInput | StockKeyCreateOrConnectWithoutPlanInput[]
    createMany?: StockKeyCreateManyPlanInputEnvelope
    connect?: StockKeyWhereUniqueInput | StockKeyWhereUniqueInput[]
  }

  export type OrderCreateNestedManyWithoutPlanInput = {
    create?: XOR<OrderCreateWithoutPlanInput, OrderUncheckedCreateWithoutPlanInput> | OrderCreateWithoutPlanInput[] | OrderUncheckedCreateWithoutPlanInput[]
    connectOrCreate?: OrderCreateOrConnectWithoutPlanInput | OrderCreateOrConnectWithoutPlanInput[]
    createMany?: OrderCreateManyPlanInputEnvelope
    connect?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
  }

  export type StockKeyUncheckedCreateNestedManyWithoutPlanInput = {
    create?: XOR<StockKeyCreateWithoutPlanInput, StockKeyUncheckedCreateWithoutPlanInput> | StockKeyCreateWithoutPlanInput[] | StockKeyUncheckedCreateWithoutPlanInput[]
    connectOrCreate?: StockKeyCreateOrConnectWithoutPlanInput | StockKeyCreateOrConnectWithoutPlanInput[]
    createMany?: StockKeyCreateManyPlanInputEnvelope
    connect?: StockKeyWhereUniqueInput | StockKeyWhereUniqueInput[]
  }

  export type OrderUncheckedCreateNestedManyWithoutPlanInput = {
    create?: XOR<OrderCreateWithoutPlanInput, OrderUncheckedCreateWithoutPlanInput> | OrderCreateWithoutPlanInput[] | OrderUncheckedCreateWithoutPlanInput[]
    connectOrCreate?: OrderCreateOrConnectWithoutPlanInput | OrderCreateOrConnectWithoutPlanInput[]
    createMany?: OrderCreateManyPlanInputEnvelope
    connect?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
  }

  export type ProductUpdateOneRequiredWithoutPlansNestedInput = {
    create?: XOR<ProductCreateWithoutPlansInput, ProductUncheckedCreateWithoutPlansInput>
    connectOrCreate?: ProductCreateOrConnectWithoutPlansInput
    upsert?: ProductUpsertWithoutPlansInput
    connect?: ProductWhereUniqueInput
    update?: XOR<XOR<ProductUpdateToOneWithWhereWithoutPlansInput, ProductUpdateWithoutPlansInput>, ProductUncheckedUpdateWithoutPlansInput>
  }

  export type StockKeyUpdateManyWithoutPlanNestedInput = {
    create?: XOR<StockKeyCreateWithoutPlanInput, StockKeyUncheckedCreateWithoutPlanInput> | StockKeyCreateWithoutPlanInput[] | StockKeyUncheckedCreateWithoutPlanInput[]
    connectOrCreate?: StockKeyCreateOrConnectWithoutPlanInput | StockKeyCreateOrConnectWithoutPlanInput[]
    upsert?: StockKeyUpsertWithWhereUniqueWithoutPlanInput | StockKeyUpsertWithWhereUniqueWithoutPlanInput[]
    createMany?: StockKeyCreateManyPlanInputEnvelope
    set?: StockKeyWhereUniqueInput | StockKeyWhereUniqueInput[]
    disconnect?: StockKeyWhereUniqueInput | StockKeyWhereUniqueInput[]
    delete?: StockKeyWhereUniqueInput | StockKeyWhereUniqueInput[]
    connect?: StockKeyWhereUniqueInput | StockKeyWhereUniqueInput[]
    update?: StockKeyUpdateWithWhereUniqueWithoutPlanInput | StockKeyUpdateWithWhereUniqueWithoutPlanInput[]
    updateMany?: StockKeyUpdateManyWithWhereWithoutPlanInput | StockKeyUpdateManyWithWhereWithoutPlanInput[]
    deleteMany?: StockKeyScalarWhereInput | StockKeyScalarWhereInput[]
  }

  export type OrderUpdateManyWithoutPlanNestedInput = {
    create?: XOR<OrderCreateWithoutPlanInput, OrderUncheckedCreateWithoutPlanInput> | OrderCreateWithoutPlanInput[] | OrderUncheckedCreateWithoutPlanInput[]
    connectOrCreate?: OrderCreateOrConnectWithoutPlanInput | OrderCreateOrConnectWithoutPlanInput[]
    upsert?: OrderUpsertWithWhereUniqueWithoutPlanInput | OrderUpsertWithWhereUniqueWithoutPlanInput[]
    createMany?: OrderCreateManyPlanInputEnvelope
    set?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    disconnect?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    delete?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    connect?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    update?: OrderUpdateWithWhereUniqueWithoutPlanInput | OrderUpdateWithWhereUniqueWithoutPlanInput[]
    updateMany?: OrderUpdateManyWithWhereWithoutPlanInput | OrderUpdateManyWithWhereWithoutPlanInput[]
    deleteMany?: OrderScalarWhereInput | OrderScalarWhereInput[]
  }

  export type StockKeyUncheckedUpdateManyWithoutPlanNestedInput = {
    create?: XOR<StockKeyCreateWithoutPlanInput, StockKeyUncheckedCreateWithoutPlanInput> | StockKeyCreateWithoutPlanInput[] | StockKeyUncheckedCreateWithoutPlanInput[]
    connectOrCreate?: StockKeyCreateOrConnectWithoutPlanInput | StockKeyCreateOrConnectWithoutPlanInput[]
    upsert?: StockKeyUpsertWithWhereUniqueWithoutPlanInput | StockKeyUpsertWithWhereUniqueWithoutPlanInput[]
    createMany?: StockKeyCreateManyPlanInputEnvelope
    set?: StockKeyWhereUniqueInput | StockKeyWhereUniqueInput[]
    disconnect?: StockKeyWhereUniqueInput | StockKeyWhereUniqueInput[]
    delete?: StockKeyWhereUniqueInput | StockKeyWhereUniqueInput[]
    connect?: StockKeyWhereUniqueInput | StockKeyWhereUniqueInput[]
    update?: StockKeyUpdateWithWhereUniqueWithoutPlanInput | StockKeyUpdateWithWhereUniqueWithoutPlanInput[]
    updateMany?: StockKeyUpdateManyWithWhereWithoutPlanInput | StockKeyUpdateManyWithWhereWithoutPlanInput[]
    deleteMany?: StockKeyScalarWhereInput | StockKeyScalarWhereInput[]
  }

  export type OrderUncheckedUpdateManyWithoutPlanNestedInput = {
    create?: XOR<OrderCreateWithoutPlanInput, OrderUncheckedCreateWithoutPlanInput> | OrderCreateWithoutPlanInput[] | OrderUncheckedCreateWithoutPlanInput[]
    connectOrCreate?: OrderCreateOrConnectWithoutPlanInput | OrderCreateOrConnectWithoutPlanInput[]
    upsert?: OrderUpsertWithWhereUniqueWithoutPlanInput | OrderUpsertWithWhereUniqueWithoutPlanInput[]
    createMany?: OrderCreateManyPlanInputEnvelope
    set?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    disconnect?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    delete?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    connect?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    update?: OrderUpdateWithWhereUniqueWithoutPlanInput | OrderUpdateWithWhereUniqueWithoutPlanInput[]
    updateMany?: OrderUpdateManyWithWhereWithoutPlanInput | OrderUpdateManyWithWhereWithoutPlanInput[]
    deleteMany?: OrderScalarWhereInput | OrderScalarWhereInput[]
  }

  export type PlanCreateNestedOneWithoutStockKeysInput = {
    create?: XOR<PlanCreateWithoutStockKeysInput, PlanUncheckedCreateWithoutStockKeysInput>
    connectOrCreate?: PlanCreateOrConnectWithoutStockKeysInput
    connect?: PlanWhereUniqueInput
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type PlanUpdateOneRequiredWithoutStockKeysNestedInput = {
    create?: XOR<PlanCreateWithoutStockKeysInput, PlanUncheckedCreateWithoutStockKeysInput>
    connectOrCreate?: PlanCreateOrConnectWithoutStockKeysInput
    upsert?: PlanUpsertWithoutStockKeysInput
    connect?: PlanWhereUniqueInput
    update?: XOR<XOR<PlanUpdateToOneWithWhereWithoutStockKeysInput, PlanUpdateWithoutStockKeysInput>, PlanUncheckedUpdateWithoutStockKeysInput>
  }

  export type UserCreateNestedOneWithoutOrdersInput = {
    create?: XOR<UserCreateWithoutOrdersInput, UserUncheckedCreateWithoutOrdersInput>
    connectOrCreate?: UserCreateOrConnectWithoutOrdersInput
    connect?: UserWhereUniqueInput
  }

  export type PlanCreateNestedOneWithoutOrdersInput = {
    create?: XOR<PlanCreateWithoutOrdersInput, PlanUncheckedCreateWithoutOrdersInput>
    connectOrCreate?: PlanCreateOrConnectWithoutOrdersInput
    connect?: PlanWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutOrdersNestedInput = {
    create?: XOR<UserCreateWithoutOrdersInput, UserUncheckedCreateWithoutOrdersInput>
    connectOrCreate?: UserCreateOrConnectWithoutOrdersInput
    upsert?: UserUpsertWithoutOrdersInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutOrdersInput, UserUpdateWithoutOrdersInput>, UserUncheckedUpdateWithoutOrdersInput>
  }

  export type PlanUpdateOneWithoutOrdersNestedInput = {
    create?: XOR<PlanCreateWithoutOrdersInput, PlanUncheckedCreateWithoutOrdersInput>
    connectOrCreate?: PlanCreateOrConnectWithoutOrdersInput
    upsert?: PlanUpsertWithoutOrdersInput
    disconnect?: PlanWhereInput | boolean
    delete?: PlanWhereInput | boolean
    connect?: PlanWhereUniqueInput
    update?: XOR<XOR<PlanUpdateToOneWithWhereWithoutOrdersInput, PlanUpdateWithoutOrdersInput>, PlanUncheckedUpdateWithoutOrdersInput>
  }

  export type UserCreateNestedOneWithoutLicenseKeysInput = {
    create?: XOR<UserCreateWithoutLicenseKeysInput, UserUncheckedCreateWithoutLicenseKeysInput>
    connectOrCreate?: UserCreateOrConnectWithoutLicenseKeysInput
    connect?: UserWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutLicenseKeysNestedInput = {
    create?: XOR<UserCreateWithoutLicenseKeysInput, UserUncheckedCreateWithoutLicenseKeysInput>
    connectOrCreate?: UserCreateOrConnectWithoutLicenseKeysInput
    upsert?: UserUpsertWithoutLicenseKeysInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutLicenseKeysInput, UserUpdateWithoutLicenseKeysInput>, UserUncheckedUpdateWithoutLicenseKeysInput>
  }

  export type UserCreateNestedOneWithoutWalletTxsInput = {
    create?: XOR<UserCreateWithoutWalletTxsInput, UserUncheckedCreateWithoutWalletTxsInput>
    connectOrCreate?: UserCreateOrConnectWithoutWalletTxsInput
    connect?: UserWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutWalletTxsNestedInput = {
    create?: XOR<UserCreateWithoutWalletTxsInput, UserUncheckedCreateWithoutWalletTxsInput>
    connectOrCreate?: UserCreateOrConnectWithoutWalletTxsInput
    upsert?: UserUpsertWithoutWalletTxsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutWalletTxsInput, UserUpdateWithoutWalletTxsInput>, UserUncheckedUpdateWithoutWalletTxsInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type OrderCreateWithoutUserInput = {
    productName: string
    planLabel: string
    amount: number
    method: string
    status?: string
    licenseKey?: string | null
    gatewayRef?: string | null
    pspServer?: number
    createdAt?: Date | string
    plan?: PlanCreateNestedOneWithoutOrdersInput
  }

  export type OrderUncheckedCreateWithoutUserInput = {
    id?: number
    planId?: number | null
    productName: string
    planLabel: string
    amount: number
    method: string
    status?: string
    licenseKey?: string | null
    gatewayRef?: string | null
    pspServer?: number
    createdAt?: Date | string
  }

  export type OrderCreateOrConnectWithoutUserInput = {
    where: OrderWhereUniqueInput
    create: XOR<OrderCreateWithoutUserInput, OrderUncheckedCreateWithoutUserInput>
  }

  export type OrderCreateManyUserInputEnvelope = {
    data: OrderCreateManyUserInput | OrderCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type LicenseKeyCreateWithoutUserInput = {
    orderId: number
    productName: string
    planLabel: string
    keyValue: string
    createdAt?: Date | string
  }

  export type LicenseKeyUncheckedCreateWithoutUserInput = {
    id?: number
    orderId: number
    productName: string
    planLabel: string
    keyValue: string
    createdAt?: Date | string
  }

  export type LicenseKeyCreateOrConnectWithoutUserInput = {
    where: LicenseKeyWhereUniqueInput
    create: XOR<LicenseKeyCreateWithoutUserInput, LicenseKeyUncheckedCreateWithoutUserInput>
  }

  export type LicenseKeyCreateManyUserInputEnvelope = {
    data: LicenseKeyCreateManyUserInput | LicenseKeyCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type WalletTxCreateWithoutUserInput = {
    type: string
    amount: number
    note?: string | null
    createdAt?: Date | string
  }

  export type WalletTxUncheckedCreateWithoutUserInput = {
    id?: number
    type: string
    amount: number
    note?: string | null
    createdAt?: Date | string
  }

  export type WalletTxCreateOrConnectWithoutUserInput = {
    where: WalletTxWhereUniqueInput
    create: XOR<WalletTxCreateWithoutUserInput, WalletTxUncheckedCreateWithoutUserInput>
  }

  export type WalletTxCreateManyUserInputEnvelope = {
    data: WalletTxCreateManyUserInput | WalletTxCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type OrderUpsertWithWhereUniqueWithoutUserInput = {
    where: OrderWhereUniqueInput
    update: XOR<OrderUpdateWithoutUserInput, OrderUncheckedUpdateWithoutUserInput>
    create: XOR<OrderCreateWithoutUserInput, OrderUncheckedCreateWithoutUserInput>
  }

  export type OrderUpdateWithWhereUniqueWithoutUserInput = {
    where: OrderWhereUniqueInput
    data: XOR<OrderUpdateWithoutUserInput, OrderUncheckedUpdateWithoutUserInput>
  }

  export type OrderUpdateManyWithWhereWithoutUserInput = {
    where: OrderScalarWhereInput
    data: XOR<OrderUpdateManyMutationInput, OrderUncheckedUpdateManyWithoutUserInput>
  }

  export type OrderScalarWhereInput = {
    AND?: OrderScalarWhereInput | OrderScalarWhereInput[]
    OR?: OrderScalarWhereInput[]
    NOT?: OrderScalarWhereInput | OrderScalarWhereInput[]
    id?: IntFilter<"Order"> | number
    userId?: IntFilter<"Order"> | number
    planId?: IntNullableFilter<"Order"> | number | null
    productName?: StringFilter<"Order"> | string
    planLabel?: StringFilter<"Order"> | string
    amount?: IntFilter<"Order"> | number
    method?: StringFilter<"Order"> | string
    status?: StringFilter<"Order"> | string
    licenseKey?: StringNullableFilter<"Order"> | string | null
    gatewayRef?: StringNullableFilter<"Order"> | string | null
    pspServer?: IntFilter<"Order"> | number
    createdAt?: DateTimeFilter<"Order"> | Date | string
  }

  export type LicenseKeyUpsertWithWhereUniqueWithoutUserInput = {
    where: LicenseKeyWhereUniqueInput
    update: XOR<LicenseKeyUpdateWithoutUserInput, LicenseKeyUncheckedUpdateWithoutUserInput>
    create: XOR<LicenseKeyCreateWithoutUserInput, LicenseKeyUncheckedCreateWithoutUserInput>
  }

  export type LicenseKeyUpdateWithWhereUniqueWithoutUserInput = {
    where: LicenseKeyWhereUniqueInput
    data: XOR<LicenseKeyUpdateWithoutUserInput, LicenseKeyUncheckedUpdateWithoutUserInput>
  }

  export type LicenseKeyUpdateManyWithWhereWithoutUserInput = {
    where: LicenseKeyScalarWhereInput
    data: XOR<LicenseKeyUpdateManyMutationInput, LicenseKeyUncheckedUpdateManyWithoutUserInput>
  }

  export type LicenseKeyScalarWhereInput = {
    AND?: LicenseKeyScalarWhereInput | LicenseKeyScalarWhereInput[]
    OR?: LicenseKeyScalarWhereInput[]
    NOT?: LicenseKeyScalarWhereInput | LicenseKeyScalarWhereInput[]
    id?: IntFilter<"LicenseKey"> | number
    userId?: IntFilter<"LicenseKey"> | number
    orderId?: IntFilter<"LicenseKey"> | number
    productName?: StringFilter<"LicenseKey"> | string
    planLabel?: StringFilter<"LicenseKey"> | string
    keyValue?: StringFilter<"LicenseKey"> | string
    createdAt?: DateTimeFilter<"LicenseKey"> | Date | string
  }

  export type WalletTxUpsertWithWhereUniqueWithoutUserInput = {
    where: WalletTxWhereUniqueInput
    update: XOR<WalletTxUpdateWithoutUserInput, WalletTxUncheckedUpdateWithoutUserInput>
    create: XOR<WalletTxCreateWithoutUserInput, WalletTxUncheckedCreateWithoutUserInput>
  }

  export type WalletTxUpdateWithWhereUniqueWithoutUserInput = {
    where: WalletTxWhereUniqueInput
    data: XOR<WalletTxUpdateWithoutUserInput, WalletTxUncheckedUpdateWithoutUserInput>
  }

  export type WalletTxUpdateManyWithWhereWithoutUserInput = {
    where: WalletTxScalarWhereInput
    data: XOR<WalletTxUpdateManyMutationInput, WalletTxUncheckedUpdateManyWithoutUserInput>
  }

  export type WalletTxScalarWhereInput = {
    AND?: WalletTxScalarWhereInput | WalletTxScalarWhereInput[]
    OR?: WalletTxScalarWhereInput[]
    NOT?: WalletTxScalarWhereInput | WalletTxScalarWhereInput[]
    id?: IntFilter<"WalletTx"> | number
    userId?: IntFilter<"WalletTx"> | number
    type?: StringFilter<"WalletTx"> | string
    amount?: IntFilter<"WalletTx"> | number
    note?: StringNullableFilter<"WalletTx"> | string | null
    createdAt?: DateTimeFilter<"WalletTx"> | Date | string
  }

  export type PlanCreateWithoutProductInput = {
    label: string
    price: number
    available?: boolean
    delivery?: string
    pspProductId?: string | null
    pspProductId2?: string | null
    pspProductId3?: string | null
    pspProductId4?: string | null
    pspProductId5?: string | null
    sort?: number
    stockKeys?: StockKeyCreateNestedManyWithoutPlanInput
    orders?: OrderCreateNestedManyWithoutPlanInput
  }

  export type PlanUncheckedCreateWithoutProductInput = {
    id?: number
    label: string
    price: number
    available?: boolean
    delivery?: string
    pspProductId?: string | null
    pspProductId2?: string | null
    pspProductId3?: string | null
    pspProductId4?: string | null
    pspProductId5?: string | null
    sort?: number
    stockKeys?: StockKeyUncheckedCreateNestedManyWithoutPlanInput
    orders?: OrderUncheckedCreateNestedManyWithoutPlanInput
  }

  export type PlanCreateOrConnectWithoutProductInput = {
    where: PlanWhereUniqueInput
    create: XOR<PlanCreateWithoutProductInput, PlanUncheckedCreateWithoutProductInput>
  }

  export type PlanCreateManyProductInputEnvelope = {
    data: PlanCreateManyProductInput | PlanCreateManyProductInput[]
    skipDuplicates?: boolean
  }

  export type PlanUpsertWithWhereUniqueWithoutProductInput = {
    where: PlanWhereUniqueInput
    update: XOR<PlanUpdateWithoutProductInput, PlanUncheckedUpdateWithoutProductInput>
    create: XOR<PlanCreateWithoutProductInput, PlanUncheckedCreateWithoutProductInput>
  }

  export type PlanUpdateWithWhereUniqueWithoutProductInput = {
    where: PlanWhereUniqueInput
    data: XOR<PlanUpdateWithoutProductInput, PlanUncheckedUpdateWithoutProductInput>
  }

  export type PlanUpdateManyWithWhereWithoutProductInput = {
    where: PlanScalarWhereInput
    data: XOR<PlanUpdateManyMutationInput, PlanUncheckedUpdateManyWithoutProductInput>
  }

  export type PlanScalarWhereInput = {
    AND?: PlanScalarWhereInput | PlanScalarWhereInput[]
    OR?: PlanScalarWhereInput[]
    NOT?: PlanScalarWhereInput | PlanScalarWhereInput[]
    id?: IntFilter<"Plan"> | number
    productId?: IntFilter<"Plan"> | number
    label?: StringFilter<"Plan"> | string
    price?: IntFilter<"Plan"> | number
    available?: BoolFilter<"Plan"> | boolean
    delivery?: StringFilter<"Plan"> | string
    pspProductId?: StringNullableFilter<"Plan"> | string | null
    pspProductId2?: StringNullableFilter<"Plan"> | string | null
    pspProductId3?: StringNullableFilter<"Plan"> | string | null
    pspProductId4?: StringNullableFilter<"Plan"> | string | null
    pspProductId5?: StringNullableFilter<"Plan"> | string | null
    sort?: IntFilter<"Plan"> | number
  }

  export type ProductCreateWithoutPlansInput = {
    name: string
    category: string
    image: string
    badge?: string | null
    sort?: number
    active?: boolean
    supportsReset?: boolean
    videoUrl?: string | null
    fileUrl?: string | null
    setupVideoUrl?: string | null
    apkFileUrl?: string | null
  }

  export type ProductUncheckedCreateWithoutPlansInput = {
    id?: number
    name: string
    category: string
    image: string
    badge?: string | null
    sort?: number
    active?: boolean
    supportsReset?: boolean
    videoUrl?: string | null
    fileUrl?: string | null
    setupVideoUrl?: string | null
    apkFileUrl?: string | null
  }

  export type ProductCreateOrConnectWithoutPlansInput = {
    where: ProductWhereUniqueInput
    create: XOR<ProductCreateWithoutPlansInput, ProductUncheckedCreateWithoutPlansInput>
  }

  export type StockKeyCreateWithoutPlanInput = {
    value: string
    status?: string
    orderId?: number | null
    createdAt?: Date | string
  }

  export type StockKeyUncheckedCreateWithoutPlanInput = {
    id?: number
    value: string
    status?: string
    orderId?: number | null
    createdAt?: Date | string
  }

  export type StockKeyCreateOrConnectWithoutPlanInput = {
    where: StockKeyWhereUniqueInput
    create: XOR<StockKeyCreateWithoutPlanInput, StockKeyUncheckedCreateWithoutPlanInput>
  }

  export type StockKeyCreateManyPlanInputEnvelope = {
    data: StockKeyCreateManyPlanInput | StockKeyCreateManyPlanInput[]
    skipDuplicates?: boolean
  }

  export type OrderCreateWithoutPlanInput = {
    productName: string
    planLabel: string
    amount: number
    method: string
    status?: string
    licenseKey?: string | null
    gatewayRef?: string | null
    pspServer?: number
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutOrdersInput
  }

  export type OrderUncheckedCreateWithoutPlanInput = {
    id?: number
    userId: number
    productName: string
    planLabel: string
    amount: number
    method: string
    status?: string
    licenseKey?: string | null
    gatewayRef?: string | null
    pspServer?: number
    createdAt?: Date | string
  }

  export type OrderCreateOrConnectWithoutPlanInput = {
    where: OrderWhereUniqueInput
    create: XOR<OrderCreateWithoutPlanInput, OrderUncheckedCreateWithoutPlanInput>
  }

  export type OrderCreateManyPlanInputEnvelope = {
    data: OrderCreateManyPlanInput | OrderCreateManyPlanInput[]
    skipDuplicates?: boolean
  }

  export type ProductUpsertWithoutPlansInput = {
    update: XOR<ProductUpdateWithoutPlansInput, ProductUncheckedUpdateWithoutPlansInput>
    create: XOR<ProductCreateWithoutPlansInput, ProductUncheckedCreateWithoutPlansInput>
    where?: ProductWhereInput
  }

  export type ProductUpdateToOneWithWhereWithoutPlansInput = {
    where?: ProductWhereInput
    data: XOR<ProductUpdateWithoutPlansInput, ProductUncheckedUpdateWithoutPlansInput>
  }

  export type ProductUpdateWithoutPlansInput = {
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    badge?: NullableStringFieldUpdateOperationsInput | string | null
    sort?: IntFieldUpdateOperationsInput | number
    active?: BoolFieldUpdateOperationsInput | boolean
    supportsReset?: BoolFieldUpdateOperationsInput | boolean
    videoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    fileUrl?: NullableStringFieldUpdateOperationsInput | string | null
    setupVideoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    apkFileUrl?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ProductUncheckedUpdateWithoutPlansInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    badge?: NullableStringFieldUpdateOperationsInput | string | null
    sort?: IntFieldUpdateOperationsInput | number
    active?: BoolFieldUpdateOperationsInput | boolean
    supportsReset?: BoolFieldUpdateOperationsInput | boolean
    videoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    fileUrl?: NullableStringFieldUpdateOperationsInput | string | null
    setupVideoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    apkFileUrl?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type StockKeyUpsertWithWhereUniqueWithoutPlanInput = {
    where: StockKeyWhereUniqueInput
    update: XOR<StockKeyUpdateWithoutPlanInput, StockKeyUncheckedUpdateWithoutPlanInput>
    create: XOR<StockKeyCreateWithoutPlanInput, StockKeyUncheckedCreateWithoutPlanInput>
  }

  export type StockKeyUpdateWithWhereUniqueWithoutPlanInput = {
    where: StockKeyWhereUniqueInput
    data: XOR<StockKeyUpdateWithoutPlanInput, StockKeyUncheckedUpdateWithoutPlanInput>
  }

  export type StockKeyUpdateManyWithWhereWithoutPlanInput = {
    where: StockKeyScalarWhereInput
    data: XOR<StockKeyUpdateManyMutationInput, StockKeyUncheckedUpdateManyWithoutPlanInput>
  }

  export type StockKeyScalarWhereInput = {
    AND?: StockKeyScalarWhereInput | StockKeyScalarWhereInput[]
    OR?: StockKeyScalarWhereInput[]
    NOT?: StockKeyScalarWhereInput | StockKeyScalarWhereInput[]
    id?: IntFilter<"StockKey"> | number
    planId?: IntFilter<"StockKey"> | number
    value?: StringFilter<"StockKey"> | string
    status?: StringFilter<"StockKey"> | string
    orderId?: IntNullableFilter<"StockKey"> | number | null
    createdAt?: DateTimeFilter<"StockKey"> | Date | string
  }

  export type OrderUpsertWithWhereUniqueWithoutPlanInput = {
    where: OrderWhereUniqueInput
    update: XOR<OrderUpdateWithoutPlanInput, OrderUncheckedUpdateWithoutPlanInput>
    create: XOR<OrderCreateWithoutPlanInput, OrderUncheckedCreateWithoutPlanInput>
  }

  export type OrderUpdateWithWhereUniqueWithoutPlanInput = {
    where: OrderWhereUniqueInput
    data: XOR<OrderUpdateWithoutPlanInput, OrderUncheckedUpdateWithoutPlanInput>
  }

  export type OrderUpdateManyWithWhereWithoutPlanInput = {
    where: OrderScalarWhereInput
    data: XOR<OrderUpdateManyMutationInput, OrderUncheckedUpdateManyWithoutPlanInput>
  }

  export type PlanCreateWithoutStockKeysInput = {
    label: string
    price: number
    available?: boolean
    delivery?: string
    pspProductId?: string | null
    pspProductId2?: string | null
    pspProductId3?: string | null
    pspProductId4?: string | null
    pspProductId5?: string | null
    sort?: number
    product: ProductCreateNestedOneWithoutPlansInput
    orders?: OrderCreateNestedManyWithoutPlanInput
  }

  export type PlanUncheckedCreateWithoutStockKeysInput = {
    id?: number
    productId: number
    label: string
    price: number
    available?: boolean
    delivery?: string
    pspProductId?: string | null
    pspProductId2?: string | null
    pspProductId3?: string | null
    pspProductId4?: string | null
    pspProductId5?: string | null
    sort?: number
    orders?: OrderUncheckedCreateNestedManyWithoutPlanInput
  }

  export type PlanCreateOrConnectWithoutStockKeysInput = {
    where: PlanWhereUniqueInput
    create: XOR<PlanCreateWithoutStockKeysInput, PlanUncheckedCreateWithoutStockKeysInput>
  }

  export type PlanUpsertWithoutStockKeysInput = {
    update: XOR<PlanUpdateWithoutStockKeysInput, PlanUncheckedUpdateWithoutStockKeysInput>
    create: XOR<PlanCreateWithoutStockKeysInput, PlanUncheckedCreateWithoutStockKeysInput>
    where?: PlanWhereInput
  }

  export type PlanUpdateToOneWithWhereWithoutStockKeysInput = {
    where?: PlanWhereInput
    data: XOR<PlanUpdateWithoutStockKeysInput, PlanUncheckedUpdateWithoutStockKeysInput>
  }

  export type PlanUpdateWithoutStockKeysInput = {
    label?: StringFieldUpdateOperationsInput | string
    price?: IntFieldUpdateOperationsInput | number
    available?: BoolFieldUpdateOperationsInput | boolean
    delivery?: StringFieldUpdateOperationsInput | string
    pspProductId?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId2?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId3?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId4?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId5?: NullableStringFieldUpdateOperationsInput | string | null
    sort?: IntFieldUpdateOperationsInput | number
    product?: ProductUpdateOneRequiredWithoutPlansNestedInput
    orders?: OrderUpdateManyWithoutPlanNestedInput
  }

  export type PlanUncheckedUpdateWithoutStockKeysInput = {
    id?: IntFieldUpdateOperationsInput | number
    productId?: IntFieldUpdateOperationsInput | number
    label?: StringFieldUpdateOperationsInput | string
    price?: IntFieldUpdateOperationsInput | number
    available?: BoolFieldUpdateOperationsInput | boolean
    delivery?: StringFieldUpdateOperationsInput | string
    pspProductId?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId2?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId3?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId4?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId5?: NullableStringFieldUpdateOperationsInput | string | null
    sort?: IntFieldUpdateOperationsInput | number
    orders?: OrderUncheckedUpdateManyWithoutPlanNestedInput
  }

  export type UserCreateWithoutOrdersInput = {
    name: string
    email: string
    passwordHash?: string | null
    googleId?: string | null
    gender?: string | null
    avatarUrl?: string | null
    role?: string
    adminPerms?: UserCreateadminPermsInput | string[]
    walletBalance?: number
    createdAt?: Date | string
    licenseKeys?: LicenseKeyCreateNestedManyWithoutUserInput
    walletTxs?: WalletTxCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutOrdersInput = {
    id?: number
    name: string
    email: string
    passwordHash?: string | null
    googleId?: string | null
    gender?: string | null
    avatarUrl?: string | null
    role?: string
    adminPerms?: UserCreateadminPermsInput | string[]
    walletBalance?: number
    createdAt?: Date | string
    licenseKeys?: LicenseKeyUncheckedCreateNestedManyWithoutUserInput
    walletTxs?: WalletTxUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutOrdersInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutOrdersInput, UserUncheckedCreateWithoutOrdersInput>
  }

  export type PlanCreateWithoutOrdersInput = {
    label: string
    price: number
    available?: boolean
    delivery?: string
    pspProductId?: string | null
    pspProductId2?: string | null
    pspProductId3?: string | null
    pspProductId4?: string | null
    pspProductId5?: string | null
    sort?: number
    product: ProductCreateNestedOneWithoutPlansInput
    stockKeys?: StockKeyCreateNestedManyWithoutPlanInput
  }

  export type PlanUncheckedCreateWithoutOrdersInput = {
    id?: number
    productId: number
    label: string
    price: number
    available?: boolean
    delivery?: string
    pspProductId?: string | null
    pspProductId2?: string | null
    pspProductId3?: string | null
    pspProductId4?: string | null
    pspProductId5?: string | null
    sort?: number
    stockKeys?: StockKeyUncheckedCreateNestedManyWithoutPlanInput
  }

  export type PlanCreateOrConnectWithoutOrdersInput = {
    where: PlanWhereUniqueInput
    create: XOR<PlanCreateWithoutOrdersInput, PlanUncheckedCreateWithoutOrdersInput>
  }

  export type UserUpsertWithoutOrdersInput = {
    update: XOR<UserUpdateWithoutOrdersInput, UserUncheckedUpdateWithoutOrdersInput>
    create: XOR<UserCreateWithoutOrdersInput, UserUncheckedCreateWithoutOrdersInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutOrdersInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutOrdersInput, UserUncheckedUpdateWithoutOrdersInput>
  }

  export type UserUpdateWithoutOrdersInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    googleId?: NullableStringFieldUpdateOperationsInput | string | null
    gender?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    adminPerms?: UserUpdateadminPermsInput | string[]
    walletBalance?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    licenseKeys?: LicenseKeyUpdateManyWithoutUserNestedInput
    walletTxs?: WalletTxUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutOrdersInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    googleId?: NullableStringFieldUpdateOperationsInput | string | null
    gender?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    adminPerms?: UserUpdateadminPermsInput | string[]
    walletBalance?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    licenseKeys?: LicenseKeyUncheckedUpdateManyWithoutUserNestedInput
    walletTxs?: WalletTxUncheckedUpdateManyWithoutUserNestedInput
  }

  export type PlanUpsertWithoutOrdersInput = {
    update: XOR<PlanUpdateWithoutOrdersInput, PlanUncheckedUpdateWithoutOrdersInput>
    create: XOR<PlanCreateWithoutOrdersInput, PlanUncheckedCreateWithoutOrdersInput>
    where?: PlanWhereInput
  }

  export type PlanUpdateToOneWithWhereWithoutOrdersInput = {
    where?: PlanWhereInput
    data: XOR<PlanUpdateWithoutOrdersInput, PlanUncheckedUpdateWithoutOrdersInput>
  }

  export type PlanUpdateWithoutOrdersInput = {
    label?: StringFieldUpdateOperationsInput | string
    price?: IntFieldUpdateOperationsInput | number
    available?: BoolFieldUpdateOperationsInput | boolean
    delivery?: StringFieldUpdateOperationsInput | string
    pspProductId?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId2?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId3?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId4?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId5?: NullableStringFieldUpdateOperationsInput | string | null
    sort?: IntFieldUpdateOperationsInput | number
    product?: ProductUpdateOneRequiredWithoutPlansNestedInput
    stockKeys?: StockKeyUpdateManyWithoutPlanNestedInput
  }

  export type PlanUncheckedUpdateWithoutOrdersInput = {
    id?: IntFieldUpdateOperationsInput | number
    productId?: IntFieldUpdateOperationsInput | number
    label?: StringFieldUpdateOperationsInput | string
    price?: IntFieldUpdateOperationsInput | number
    available?: BoolFieldUpdateOperationsInput | boolean
    delivery?: StringFieldUpdateOperationsInput | string
    pspProductId?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId2?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId3?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId4?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId5?: NullableStringFieldUpdateOperationsInput | string | null
    sort?: IntFieldUpdateOperationsInput | number
    stockKeys?: StockKeyUncheckedUpdateManyWithoutPlanNestedInput
  }

  export type UserCreateWithoutLicenseKeysInput = {
    name: string
    email: string
    passwordHash?: string | null
    googleId?: string | null
    gender?: string | null
    avatarUrl?: string | null
    role?: string
    adminPerms?: UserCreateadminPermsInput | string[]
    walletBalance?: number
    createdAt?: Date | string
    orders?: OrderCreateNestedManyWithoutUserInput
    walletTxs?: WalletTxCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutLicenseKeysInput = {
    id?: number
    name: string
    email: string
    passwordHash?: string | null
    googleId?: string | null
    gender?: string | null
    avatarUrl?: string | null
    role?: string
    adminPerms?: UserCreateadminPermsInput | string[]
    walletBalance?: number
    createdAt?: Date | string
    orders?: OrderUncheckedCreateNestedManyWithoutUserInput
    walletTxs?: WalletTxUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutLicenseKeysInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutLicenseKeysInput, UserUncheckedCreateWithoutLicenseKeysInput>
  }

  export type UserUpsertWithoutLicenseKeysInput = {
    update: XOR<UserUpdateWithoutLicenseKeysInput, UserUncheckedUpdateWithoutLicenseKeysInput>
    create: XOR<UserCreateWithoutLicenseKeysInput, UserUncheckedCreateWithoutLicenseKeysInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutLicenseKeysInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutLicenseKeysInput, UserUncheckedUpdateWithoutLicenseKeysInput>
  }

  export type UserUpdateWithoutLicenseKeysInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    googleId?: NullableStringFieldUpdateOperationsInput | string | null
    gender?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    adminPerms?: UserUpdateadminPermsInput | string[]
    walletBalance?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    orders?: OrderUpdateManyWithoutUserNestedInput
    walletTxs?: WalletTxUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutLicenseKeysInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    googleId?: NullableStringFieldUpdateOperationsInput | string | null
    gender?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    adminPerms?: UserUpdateadminPermsInput | string[]
    walletBalance?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    orders?: OrderUncheckedUpdateManyWithoutUserNestedInput
    walletTxs?: WalletTxUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateWithoutWalletTxsInput = {
    name: string
    email: string
    passwordHash?: string | null
    googleId?: string | null
    gender?: string | null
    avatarUrl?: string | null
    role?: string
    adminPerms?: UserCreateadminPermsInput | string[]
    walletBalance?: number
    createdAt?: Date | string
    orders?: OrderCreateNestedManyWithoutUserInput
    licenseKeys?: LicenseKeyCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutWalletTxsInput = {
    id?: number
    name: string
    email: string
    passwordHash?: string | null
    googleId?: string | null
    gender?: string | null
    avatarUrl?: string | null
    role?: string
    adminPerms?: UserCreateadminPermsInput | string[]
    walletBalance?: number
    createdAt?: Date | string
    orders?: OrderUncheckedCreateNestedManyWithoutUserInput
    licenseKeys?: LicenseKeyUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutWalletTxsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutWalletTxsInput, UserUncheckedCreateWithoutWalletTxsInput>
  }

  export type UserUpsertWithoutWalletTxsInput = {
    update: XOR<UserUpdateWithoutWalletTxsInput, UserUncheckedUpdateWithoutWalletTxsInput>
    create: XOR<UserCreateWithoutWalletTxsInput, UserUncheckedCreateWithoutWalletTxsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutWalletTxsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutWalletTxsInput, UserUncheckedUpdateWithoutWalletTxsInput>
  }

  export type UserUpdateWithoutWalletTxsInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    googleId?: NullableStringFieldUpdateOperationsInput | string | null
    gender?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    adminPerms?: UserUpdateadminPermsInput | string[]
    walletBalance?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    orders?: OrderUpdateManyWithoutUserNestedInput
    licenseKeys?: LicenseKeyUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutWalletTxsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    googleId?: NullableStringFieldUpdateOperationsInput | string | null
    gender?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    adminPerms?: UserUpdateadminPermsInput | string[]
    walletBalance?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    orders?: OrderUncheckedUpdateManyWithoutUserNestedInput
    licenseKeys?: LicenseKeyUncheckedUpdateManyWithoutUserNestedInput
  }

  export type OrderCreateManyUserInput = {
    id?: number
    planId?: number | null
    productName: string
    planLabel: string
    amount: number
    method: string
    status?: string
    licenseKey?: string | null
    gatewayRef?: string | null
    pspServer?: number
    createdAt?: Date | string
  }

  export type LicenseKeyCreateManyUserInput = {
    id?: number
    orderId: number
    productName: string
    planLabel: string
    keyValue: string
    createdAt?: Date | string
  }

  export type WalletTxCreateManyUserInput = {
    id?: number
    type: string
    amount: number
    note?: string | null
    createdAt?: Date | string
  }

  export type OrderUpdateWithoutUserInput = {
    productName?: StringFieldUpdateOperationsInput | string
    planLabel?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    method?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    licenseKey?: NullableStringFieldUpdateOperationsInput | string | null
    gatewayRef?: NullableStringFieldUpdateOperationsInput | string | null
    pspServer?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    plan?: PlanUpdateOneWithoutOrdersNestedInput
  }

  export type OrderUncheckedUpdateWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    planId?: NullableIntFieldUpdateOperationsInput | number | null
    productName?: StringFieldUpdateOperationsInput | string
    planLabel?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    method?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    licenseKey?: NullableStringFieldUpdateOperationsInput | string | null
    gatewayRef?: NullableStringFieldUpdateOperationsInput | string | null
    pspServer?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderUncheckedUpdateManyWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    planId?: NullableIntFieldUpdateOperationsInput | number | null
    productName?: StringFieldUpdateOperationsInput | string
    planLabel?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    method?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    licenseKey?: NullableStringFieldUpdateOperationsInput | string | null
    gatewayRef?: NullableStringFieldUpdateOperationsInput | string | null
    pspServer?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LicenseKeyUpdateWithoutUserInput = {
    orderId?: IntFieldUpdateOperationsInput | number
    productName?: StringFieldUpdateOperationsInput | string
    planLabel?: StringFieldUpdateOperationsInput | string
    keyValue?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LicenseKeyUncheckedUpdateWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    orderId?: IntFieldUpdateOperationsInput | number
    productName?: StringFieldUpdateOperationsInput | string
    planLabel?: StringFieldUpdateOperationsInput | string
    keyValue?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LicenseKeyUncheckedUpdateManyWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    orderId?: IntFieldUpdateOperationsInput | number
    productName?: StringFieldUpdateOperationsInput | string
    planLabel?: StringFieldUpdateOperationsInput | string
    keyValue?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WalletTxUpdateWithoutUserInput = {
    type?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    note?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WalletTxUncheckedUpdateWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    note?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WalletTxUncheckedUpdateManyWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    note?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PlanCreateManyProductInput = {
    id?: number
    label: string
    price: number
    available?: boolean
    delivery?: string
    pspProductId?: string | null
    pspProductId2?: string | null
    pspProductId3?: string | null
    pspProductId4?: string | null
    pspProductId5?: string | null
    sort?: number
  }

  export type PlanUpdateWithoutProductInput = {
    label?: StringFieldUpdateOperationsInput | string
    price?: IntFieldUpdateOperationsInput | number
    available?: BoolFieldUpdateOperationsInput | boolean
    delivery?: StringFieldUpdateOperationsInput | string
    pspProductId?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId2?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId3?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId4?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId5?: NullableStringFieldUpdateOperationsInput | string | null
    sort?: IntFieldUpdateOperationsInput | number
    stockKeys?: StockKeyUpdateManyWithoutPlanNestedInput
    orders?: OrderUpdateManyWithoutPlanNestedInput
  }

  export type PlanUncheckedUpdateWithoutProductInput = {
    id?: IntFieldUpdateOperationsInput | number
    label?: StringFieldUpdateOperationsInput | string
    price?: IntFieldUpdateOperationsInput | number
    available?: BoolFieldUpdateOperationsInput | boolean
    delivery?: StringFieldUpdateOperationsInput | string
    pspProductId?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId2?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId3?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId4?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId5?: NullableStringFieldUpdateOperationsInput | string | null
    sort?: IntFieldUpdateOperationsInput | number
    stockKeys?: StockKeyUncheckedUpdateManyWithoutPlanNestedInput
    orders?: OrderUncheckedUpdateManyWithoutPlanNestedInput
  }

  export type PlanUncheckedUpdateManyWithoutProductInput = {
    id?: IntFieldUpdateOperationsInput | number
    label?: StringFieldUpdateOperationsInput | string
    price?: IntFieldUpdateOperationsInput | number
    available?: BoolFieldUpdateOperationsInput | boolean
    delivery?: StringFieldUpdateOperationsInput | string
    pspProductId?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId2?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId3?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId4?: NullableStringFieldUpdateOperationsInput | string | null
    pspProductId5?: NullableStringFieldUpdateOperationsInput | string | null
    sort?: IntFieldUpdateOperationsInput | number
  }

  export type StockKeyCreateManyPlanInput = {
    id?: number
    value: string
    status?: string
    orderId?: number | null
    createdAt?: Date | string
  }

  export type OrderCreateManyPlanInput = {
    id?: number
    userId: number
    productName: string
    planLabel: string
    amount: number
    method: string
    status?: string
    licenseKey?: string | null
    gatewayRef?: string | null
    pspServer?: number
    createdAt?: Date | string
  }

  export type StockKeyUpdateWithoutPlanInput = {
    value?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    orderId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StockKeyUncheckedUpdateWithoutPlanInput = {
    id?: IntFieldUpdateOperationsInput | number
    value?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    orderId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StockKeyUncheckedUpdateManyWithoutPlanInput = {
    id?: IntFieldUpdateOperationsInput | number
    value?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    orderId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderUpdateWithoutPlanInput = {
    productName?: StringFieldUpdateOperationsInput | string
    planLabel?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    method?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    licenseKey?: NullableStringFieldUpdateOperationsInput | string | null
    gatewayRef?: NullableStringFieldUpdateOperationsInput | string | null
    pspServer?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutOrdersNestedInput
  }

  export type OrderUncheckedUpdateWithoutPlanInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    productName?: StringFieldUpdateOperationsInput | string
    planLabel?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    method?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    licenseKey?: NullableStringFieldUpdateOperationsInput | string | null
    gatewayRef?: NullableStringFieldUpdateOperationsInput | string | null
    pspServer?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderUncheckedUpdateManyWithoutPlanInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    productName?: StringFieldUpdateOperationsInput | string
    planLabel?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    method?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    licenseKey?: NullableStringFieldUpdateOperationsInput | string | null
    gatewayRef?: NullableStringFieldUpdateOperationsInput | string | null
    pspServer?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}