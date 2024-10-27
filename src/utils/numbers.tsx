import { ReactNode } from "react";

export function formatCurrency(
  currency: number,
  type: string = "$"
): ReactNode {
  const MINPRECISION = 2;

  if (currency >= 1) {
    return type === "$" ? (
      <span>${toLocaleString(currency, MINPRECISION, MINPRECISION)}</span>
    ) : (
      <span>
        {toLocaleString(currency, MINPRECISION, MINPRECISION)}
        {type}
      </span>
    );
  } else if (currency > 0.000009999) {
    // return toLocaleString(currency, MINPRECISION, MAXPRECISION);
    const match = currency.toFixed(20).match(/0\.0*([123456789]{1}\d{1,3})/);
    if (match) {
      return type === "$" ? (
        <span>${match[0]}</span>
      ) : (
        <span>
          {match[0]}
          <span> {type}</span>
        </span>
      );
    } else return <span>null</span>;
  } else {
    // edge case 10390e-10 => 10390 * 10^-10 => 10390/ (10/10^10)
    const match = currency.toFixed(20).match(/0\.0*([123456789]{1}\d{1,3})/);
    if (match) {
      const groupIndex = match[0].indexOf(match[1]);

      return type === "$" ? (
        <span title={`${match[0]}`}>
          $0.0
          <sub>{groupIndex - 2}</sub>
          {match[1]}
        </span>
      ) : (
        <span title={`${match[0]}`}>
          0.0
          <sub>{groupIndex - 2}</sub>
          {match[1]}
          <span> {type}</span>
        </span>
      );
    } else return <span>null</span>; //we never expect this, but just in case
  }
}

export function formatPercentage(percentage: number): string {
  const MIN_MAX_PRECISION = 2;
  return `${toLocaleString(percentage, MIN_MAX_PRECISION, MIN_MAX_PRECISION)}`;
}

export function formatCompactNumber(number: number) {
  const MINPRECISION = 0;
  //Don't expect this to exer happen but it is here just in case
  if (number < 1) {
    return formatPercentage(number);
  }

  if (number < 1000) {
    return Math.round(number).toString();
  }

  let compactNumber: number | undefined;

  if (number >= 1000 && number < 1000000) {
    compactNumber = number / 1000;
    return `${toLocaleString(compactNumber, MINPRECISION)}K`;
  }

  if (number >= 1000000 && number < 1000000000) {
    compactNumber = number / 1000000;
    return `${toLocaleString(compactNumber, MINPRECISION)}M`;
  }
  if (number >= 1000000000 && number < 1000000000000) {
    compactNumber = number / 1000000000;
    return `${toLocaleString(compactNumber, MINPRECISION)}B`;
  }
  if (number >= 1000000000000 && number < 1000000000000000) {
    compactNumber = number / 1000000000000;
    return `${toLocaleString(compactNumber, MINPRECISION)}T`;
  }
  if (number >= 1000000000000000) {
    compactNumber = number / 1000000000000000;
    return `${toLocaleString(compactNumber, MINPRECISION)}Q`;
  }

  return "null"; //will happen only the number >= 1QD fails
}

function toLocaleString(
  number: number,
  minFractionDigits: number = 2,
  maxFractionDigits: number = 2
) {
  return number.toLocaleString("en-Us", {
    maximumFractionDigits: maxFractionDigits,
    minimumFractionDigits: minFractionDigits,
  });
}
