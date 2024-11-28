import { ReactNode } from "react";

export function formatCurrency(
  currency: number,
  nativeCurrency: string = "$",
  MINPRECISION = 2,
  MAXPRECISION = 2
): ReactNode {
  if (currency >= 1) {
    return nativeCurrency === "$" ? (
      <span>${toLocaleString(currency, MINPRECISION, MAXPRECISION)}</span>
    ) : (
      <span className="flex gap-1">
        {toLocaleString(currency, MINPRECISION, MAXPRECISION)}
        <span>{nativeCurrency}</span>
      </span>
    );
  } else if (currency > 0.000009999) {
    // return toLocaleString(currency, MINPRECISION, MAXPRECISION);
    const match = currency.toFixed(20).match(/0\.0*([123456789]{1}\d{1,3})/);
    if (match) {
      return nativeCurrency === "$" ? (
        <span>${match[0]}</span>
      ) : (
        <span className="flex items-center gap-1">
          {match[0]}
          <span> {nativeCurrency}</span>
        </span>
      );
    } else return <span>null</span>;
  } else {
    // edge case 10390e-10 => 10390 * 10^-10 => 10390/ (10/10^10)
    const match = currency.toFixed(20).match(/0\.0*([123456789]{1}\d{1,3})/);
    if (match) {
      const groupIndex = match[0].indexOf(match[1]);

      return nativeCurrency === "$" ? (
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
          <span> {nativeCurrency}</span>
        </span>
      );
    } else return <span>null</span>; //we never expect this, but just in case
  }
}

export function formatCurrencyPlain(
  currency: number,
  MINPRECISION = 2,
  MAXPRECISION = 2
) {
  if (currency >= 1) {
    return toLocaleString(currency, MINPRECISION, MAXPRECISION);
  } else if (currency > 0.000009999) {
    // return toLocaleString(currency, MINPRECISION, MAXPRECISION);
    const match = currency.toFixed(20).match(/0\.0*([123456789]{1}\d{1,3})/);
    if (match) {
      return match[0];
    } else return 0;
  } else {
    // edge case 10390e-10 => 10390 * 10^-10 => 10390/ (10/10^10)
    const match = currency.toFixed(20).match(/0\.0*([123456789]{1}\d{1,3})/);
    if (match) {
      const groupIndex = match[0].indexOf(match[1]);

      return match[0];
    } else return 0; //we never expect this, but just in case
  }
}

export function formatPercentage(
  percentage: number,
  MIN_MAX_PRECISION = 2
): string {
  return `${percentage.toFixed(MIN_MAX_PRECISION)}`;
}

export function formatCompactNumber(
  number: number,
  nativeCurrency?: string,
  MINPRECISION = 0,
  MAXPRECISION = 2
) {
  //Don't expect this to exer happen but it is here just in case
  if (number < 1) {
    return formatPercentage(number);
  }

  if (number < 1000) {
    if (nativeCurrency) {
      return `${Math.round(number).toString()} ${nativeCurrency}`;
    }
    return Math.round(number).toString();
  }

  let compactNumber: number | undefined;

  if (number >= 1000 && number < 1000000) {
    compactNumber = number / 1000;
    if (nativeCurrency) {
      return `${toLocaleString(
        compactNumber,
        MINPRECISION,
        MAXPRECISION
      )}K ${nativeCurrency}`;
    }
    return `${toLocaleString(compactNumber, MINPRECISION, MAXPRECISION)}K`;
  }

  if (number >= 1000000 && number < 1000000000) {
    compactNumber = number / 1000000;
    if (nativeCurrency) {
      return `${toLocaleString(
        compactNumber,
        MINPRECISION,
        MAXPRECISION
      )}M ${nativeCurrency}`;
    }
    return `${toLocaleString(compactNumber, MINPRECISION, MAXPRECISION)}M`;
  }
  if (number >= 1000000000 && number < 1000000000000) {
    compactNumber = number / 1000000000;
    if (nativeCurrency) {
      return `${toLocaleString(
        compactNumber,
        MINPRECISION,
        MAXPRECISION
      )}B ${nativeCurrency}`;
    }
    return `${toLocaleString(compactNumber, MINPRECISION, MAXPRECISION)}B`;
  }
  if (number >= 1000000000000 && number < 1000000000000000) {
    compactNumber = number / 1000000000000;
    if (nativeCurrency) {
      return `${toLocaleString(
        compactNumber,
        MINPRECISION,
        MAXPRECISION
      )}T ${nativeCurrency}`;
    }
    return `${toLocaleString(compactNumber, MINPRECISION, MAXPRECISION)}T`;
  }
  if (number >= 1000000000000000) {
    compactNumber = number / 1000000000000000;
    if (nativeCurrency) {
      return `${toLocaleString(
        compactNumber,
        MINPRECISION,
        MAXPRECISION
      )}Q ${nativeCurrency}`;
    }
    return `${toLocaleString(compactNumber, MINPRECISION, MAXPRECISION)}Q`;
  }

  return "null"; //will happen only the number >= 1QD fails
}

export function toLocaleString(
  number: number,
  minFractionDigits: number = 2,
  maxFractionDigits: number = 2
) {
  return number.toLocaleString("en-Us", {
    maximumFractionDigits: maxFractionDigits,
    minimumFractionDigits: minFractionDigits,
  });
}

export function toNativeCurrencyCompact(
  dollarAmmount: number,
  currentNativeCurrencyPrice: number,
  nativeCurrency: string,
  MINPRECISION = 0,
  MAXPRECISION = 2
) {
  const nativeCurrencyConversion = dollarAmmount / currentNativeCurrencyPrice;
  return formatCompactNumber(
    nativeCurrencyConversion,
    nativeCurrency,
    MINPRECISION,
    MAXPRECISION
  );
}
export function toNativeCurrency(
  dollarAmmount: number,
  currentNativeCurrencyPrice: number,
  nativeCurrency: string,
  MINPRECISION = 2,
  MAXPRECISION = 2
) {
  const nativeCurrencyConversion = dollarAmmount / currentNativeCurrencyPrice;
  return formatCurrency(
    nativeCurrencyConversion,
    nativeCurrency,
    MINPRECISION,
    MAXPRECISION
  );
}
