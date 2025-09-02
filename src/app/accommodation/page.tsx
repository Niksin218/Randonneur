// src/app/accommodation/page.tsx
'use client';
import {useCallback, useState} from 'react';
import {useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {
  AccommodationAdvisorInput,
  getAccommodationAdviceAction,
  AccommodationAdvisorOutputSchema,
} from '@/app/actions';
import {Button} from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {Input} from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {useTranslation} from 'react-i18next';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

function AdviceDisplay({
  advice,
}: {
  advice: AccommodationAdvisorInput | null;
}) {
  const {t} = useTranslation();
  if (!advice) return null;

  return (
    <Card className="flex-grow flex flex-col">
      <CardHeader>
        <CardTitle>{t('accommodation.advice.title')}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6 flex-grow">
        <div>
          <h3 className="text-lg font-semibold text-code-class mb-2">
            {t('accommodation.advice.neighborhoods.title')}
          </h3>
          <ul className="space-y-2 list-disc pl-5">
            {advice.neighborhoods.map((neighborhood, index) => (
              <li key={index} className="text-foreground/80">
                {neighborhood}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-code-class mb-2">
            {t('accommodation.advice.accommodationTypes.title')}
          </h3>
          <Accordion type="single" collapsible className="w-full">
            {advice.accommodationTypes.map((type, index) => (
              <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger className="text-code-variable font-semibold">
                  {type.type}
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-4 pl-2">
                    <div>
                      <h4 className="font-semibold text-code-function">
                        {t('accommodation.advice.accommodationTypes.pros')}
                      </h4>
                      <ul className="list-disc pl-5 space-y-1 mt-1 text-foreground/80">
                        {type.pros.map((pro, i) => (
                          <li key={i}>{pro}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-code-function">
                        {t('accommodation.advice.accommodationTypes.cons')}
                      </h4>
                      <ul className="list-disc pl-5 space-y-1 mt-1 text-foreground/80">
                        {type.cons.map((con, i) => (
                          <li key={i}>{con}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-code-function">
                        {t(
                          'accommodation.advice.accommodationTypes.reviewSummary'
                        )}
                      </h4>
                      <p className="mt-1 text-foreground/80 italic">
                        {type.reviewSummary}
                      </p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-code-class mb-2">
            {t('accommodation.advice.bookingTips.title')}
          </h3>
          <ul className="space-y-2 list-disc pl-5 text-foreground/80">
            {advice.bookingTips.map((tip, index) => (
              <li key={index}>{tip}</li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}

export default function AccommodationPage() {
  const {t, i18n} = useTranslation();
  const [advice, setAdvice] = useState<AccommodationAdvisorInput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<AccommodationAdvisorInput>({
    resolver: zodResolver(AccommodationAdvisorOutputSchema),
    defaultValues: {
      destination: '',
      budget: 'budget',
      travelStyle: 'backpacker',
      language: i18n.language,
    },
  });

  const onSubmit = useCallback(
    async (data: AccommodationAdvisorInput) => {
      setIsLoading(true);
      setAdvice(null);
      try {
        const result = await getAccommodationAdviceAction({
          ...data,
          language: i18n.language,
        });
        setAdvice(result);
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    },
    [i18n.language]
  );

  return (
    <div className="flex flex-col md:flex-row gap-8 p-4 md:p-8">
      <Card className="md:w-1/2 lg:w-1/3">
        <CardHeader>
          <CardTitle
            dangerouslySetInnerHTML={{
              __html: t('accommodation.form.title'),
            }}
          ></CardTitle>
          <CardDescription
            dangerouslySetInnerHTML={{
              __html: t('accommodation.form.description'),
            }}
          ></CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="destination"
                render={({field}) => (
                  <FormItem>
                    <FormLabel>{t('accommodation.form.destination')}</FormLabel>
                    <FormControl>
                      <Input
                        placeholder={t(
                          'accommodation.form.destination_placeholder'
                        )}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="budget"
                render={({field}) => (
                  <FormItem>
                    <FormLabel>{t('accommodation.form.budget')}</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue
                            placeholder={t(
                              'accommodation.form.budget_placeholder'
                            )}
                          />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="budget">
                          {t('accommodation.form.budget_options.budget')}
                        </SelectItem>
                        <SelectItem value="mid-range">
                          {t('accommodation.form.budget_options.mid-range')}
                        </SelectItem>
                        <SelectItem value="luxury">
                          {t('accommodation.form.budget_options.luxury')}
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="travelStyle"
                render={({field}) => (
                  <FormItem>
                    <FormLabel>{t('accommodation.form.travel_style')}</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue
                            placeholder={t(
                              'accommodation.form.travel_style_placeholder'
                            )}
                          />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="solo">
                          {t('accommodation.form.travel_style_options.solo')}
                        </SelectItem>
                        <SelectItem value="couple">
                          {t('accommodation.form.travel_style_options.couple')}
                        </SelectItem>
                        <SelectItem value="family">
                          {t('accommodation.form.travel_style_options.family')}
                        </SelectItem>
                        <SelectItem value="backpacker">
                          {t(
                            'accommodation.form.travel_style_options.backpacker'
                          )}
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading}>
                {isLoading
                  ? t('accommodation.form.button_loading')
                  : t('accommodation.form.button_submit')}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
      {isLoading && (
        <div className="flex-grow flex items-center justify-center">
          <div className="flex flex-col items-center gap-2">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            <p className="text-muted-foreground">
              {t('accommodation.form.loading_text')}
            </p>
          </div>
        </div>
      )}
      {advice && <AdviceDisplay advice={advice} />}
    </div>
  );
}
