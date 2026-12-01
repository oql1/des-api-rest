/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       additionalProperties: false
 *       required:
 *         - id
 *         - username
 *         - email
 *         - role
 *       properties:
 *         id:
 *           type: integer
 *           minimum: 1
 *           example: 1
 *         username:
 *           type: string
 *           minLength: 1
 *           maxLength: 32
 *           example: user
 *         email:
 *           type: string
 *           format: email
 *           example: user@example.com
 *         role:
 *           type: string
 *           enum: [admin, user]
 *           example: user
 *     RegisterInput:
 *       type: object
 *       additionalProperties: false
 *       required:
 *         - username
 *         - email
 *         - password
 *       properties:
 *         username:
 *           type: string
 *           minLength: 1
 *           maxLength: 32
 *           example: user
 *         email:
 *           type: string
 *           format: email
 *           example: user@example.com
 *         password:
 *           type: string
 *           minLength: 8
 *           maxLength: 128
 *           writeOnly: true
 *           example: Password123!
 *     LoginInput:
 *       type: object
 *       required:
 *         - email
 *         - password
 *       properties:
 *         email:
 *           type: string
 *           format: email
 *           example: user@example.com
 *         password:
 *           type: string
 *           minLength: 1
 *           maxLength: 128
 *           writeOnly: true
 *           example: Password123!
 *     AccessToken:
 *       type: object
 *       additionalProperties: false
 *       required:
 *         - accessToken
 *       properties:
 *         accessToken:
 *           type: string
 *           example: <token JWT>
 *     Error:
 *       type: object
 *       additionalProperties: false
 *       required:
 *         - error
 *       properties:
 *         error:
 *           type: string
 *     ValidationError:
 *       type: object
 *       additionalProperties: false
 *       required:
 *         - error
 *         - details
 *       properties:
 *         error:
 *           type: string
 *         details:
 *           type: array
 *           items:
 *             type: object
 *             additionalProperties: false
 *             required:
 *               - field
 *               - message
 *             properties:
 *               field:
 *                 type: string
 *               message:
 *                 type: string
 *   responses:
 *     Forbidden:
 *       description: Permisos insuficientes.
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/Error"
 *           example:
 *             error: Forbidden
 *     Unauthorized:
 *       description: Token ausente, inválido o expirado, o usuario no encontrado.
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/Error"
 *           example:
 *             error: Unauthorized
 *     NotFound:
 *       description: Usuario no encontrado.
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/Error"
 *           example:
 *             error: User not found
 */
