/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       additionalProperties: false
 *       required:
 *         - id
 *         - name
 *         - email
 *         - role
 *       properties:
 *         id:
 *           type: integer
 *           minimum: 1
 *         name:
 *           type: string
 *           minLength: 1
 *           maxLength: 100
 *         email:
 *           type: string
 *           format: email
 *         role:
 *           type: string
 *           enum: [admin, user]
 *     RegisterInput:
 *       type: object
 *       additionalProperties: false
 *       required:
 *         - name
 *         - email
 *         - password
 *       properties:
 *         name:
 *           type: string
 *           minLength: 1
 *           maxLength: 100
 *         email:
 *           type: string
 *           format: email
 *         password:
 *           type: string
 *           minLength: 8
 *           maxLength: 128
 *           writeOnly: true
 *     LoginInput:
 *       type: object
 *       required:
 *         - email
 *         - password
 *       properties:
 *         email:
 *           type: string
 *           format: email
 *         password:
 *           type: string
 *           minLength: 1
 *           maxLength: 128
 *           writeOnly: true
 *     AccessToken:
 *       type: object
 *       additionalProperties: false
 *       required:
 *         - accessToken
 *       properties:
 *         accessToken:
 *           type: string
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
 *       description: El usuario no tiene permiso para realizar la acción.
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/Error"
 *     Unauthorized:
 *       description: JWT ausente, inválido o expirado, o usuario inexistente.
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/Error"
 *     NotFound:
 *       description: Usuario no encontrado.
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/Error"
 */
