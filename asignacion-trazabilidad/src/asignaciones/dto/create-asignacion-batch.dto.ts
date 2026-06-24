import { Type } from 'class-transformer';
import {
  IsArray,
  ArrayMinSize,
  ArrayNotEmpty,
  ValidateNested,
  IsUUID,
  IsNotEmpty,
} from 'class-validator';

/**
 * Elemento individual dentro del batch — solo el vehicleId,
 * ya que el userId es compartido para todo el lote.
 */
export class BatchVehicleItemDto {
  @IsNotEmpty({ message: 'vehicleId no puede estar vacío' })
  @IsUUID('4', { message: 'vehicleId debe ser un UUID' })
  vehicleId: string;
}

/**
 * DTO para asignar múltiples vehículos a un mismo propietario en batch.
 *
 * Ejemplo de payload:
 * {
 *   "userId": 5,
 *   "vehiculos": [
 *     { "vehicleId": 10 },
 *     { "vehicleId": 11 },
 *     { "vehicleId": 12 }
 *   ]
 * }
 */
export class CreateAsignacionBatchDto {
  /** ID del propietario (usuario) */
  @IsNotEmpty({ message: 'userId no puede estar vacío' })
  @IsUUID('4', { message: 'userId debe ser un UUID' })
  userId: string;

  /** Lista de vehículos a asignar */
  @IsArray({ message: 'vehiculos debe ser un arreglo' })
  @ArrayNotEmpty({ message: 'vehiculos no puede estar vacío' })
  @ArrayMinSize(1, { message: 'Debe incluir al menos un vehículo' })
  @ValidateNested({ each: true })
  @Type(() => BatchVehicleItemDto)
  vehiculos: BatchVehicleItemDto[];
}
